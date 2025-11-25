"use client";

import { createContext, useContext, useEffect, useState } from 'react'

interface User {
  id: string;
  email?: string;
  user_metadata?: {
    full_name?: string;
    avatar_url?: string;
    [key: string]: any;
  };
  [key: string]: any;
}

interface Profile {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  bio?: string
  location?: string
  website?: string
  created_at: string
  updated_at: string
}

interface AuthContextType {
  user: User | null
  profile: Profile | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: any }>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<Profile>) => Promise<{ error: any }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Kiểm tra xem đã đăng nhập chưa khi tải lại trang
    const initSession = async () => {
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const storedSession = localStorage.getItem('socialconnect_session');
      if (storedSession) {
        try {
          const parsedUser = JSON.parse(storedSession);
          setUser(parsedUser);
          setProfile({
            id: parsedUser.id,
            email: parsedUser.email || "",
            full_name: parsedUser.user_metadata?.full_name || "User",
            avatar_url: parsedUser.user_metadata?.avatar_url || "https://github.com/shadcn.png",
            bio: "Tài khoản demo.",
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          });
        } catch (e) {
          localStorage.removeItem('socialconnect_session');
        }
      }
      setLoading(false)
    }

    initSession();
  }, [])

  const signIn = async (email: string, password: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000)); // Giả lập loading
    
    // 1. Kiểm tra tài khoản Demo mặc định
    if (email === 'demo@socialconnect.com' && password === 'demo123') {
        const demoUser = createMockUser('demo-user-id', email, 'Demo User');
        saveSession(demoUser);
        return { error: null }
    }

    // 2. Kiểm tra tài khoản đã đăng ký (lưu trong LocalStorage)
    const storedUsers = JSON.parse(localStorage.getItem('socialconnect_users') || '[]');
    const foundUser = storedUsers.find((u: any) => u.email === email && u.password === password);

    if (foundUser) {
        const loggedInUser = createMockUser(foundUser.id, foundUser.email, foundUser.fullName);
        saveSession(loggedInUser);
        return { error: null };
    }

    // 3. Nếu không khớp cái nào -> Báo lỗi
    return { error: { message: "Email hoặc mật khẩu không chính xác!" } }
  }

  const signUp = async (email: string, password: string, fullName: string) => {
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Kiểm tra email đã tồn tại chưa
    const storedUsers = JSON.parse(localStorage.getItem('socialconnect_users') || '[]');
    if (storedUsers.some((u: any) => u.email === email)) {
        return { error: { message: "Email này đã được sử dụng!" } };
    }

    // Lưu thông tin đăng ký vào "Database giả" (LocalStorage)
    const newUser = {
        id: Math.random().toString(36).substr(2, 9),
        email,
        password, // Lưu password ở client là không an toàn thực tế, nhưng ok cho demo
        fullName
    };
    
    storedUsers.push(newUser);
    localStorage.setItem('socialconnect_users', JSON.stringify(storedUsers));

    // Tự động đăng nhập luôn sau khi đăng ký
    const userSession = createMockUser(newUser.id, email, fullName);
    saveSession(userSession);

    return { error: null }
  }

  const signOut = async () => {
    await new Promise(resolve => setTimeout(resolve, 500));
    setUser(null)
    setProfile(null)
    localStorage.removeItem('socialconnect_session');
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!profile) return { error: 'Chưa đăng nhập' };
    setProfile(prev => prev ? { ...prev, ...updates } : null);
    return { error: null }
  }

  // Helper functions
  const createMockUser = (id: string, email: string, fullName: string): User => ({
    id,
    email,
    user_metadata: {
        full_name: fullName,
        avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${fullName}` // Tạo avatar ngẫu nhiên theo tên
    }
  });

  const saveSession = (user: User) => {
    setUser(user);
    setProfile({
        id: user.id,
        email: user.email || "",
        full_name: user.user_metadata?.full_name || "",
        avatar_url: user.user_metadata?.avatar_url,
        bio: "Thành viên mới của SocialConnect",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
    });
    localStorage.setItem('socialconnect_session', JSON.stringify(user));
  }

  const value = {
    user,
    profile,
    loading,
    signIn,
    signUp,
    signOut,
    updateProfile,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}