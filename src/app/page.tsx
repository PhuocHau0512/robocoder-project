"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext"; // Sử dụng AuthContext mới
import CreatePost from "@/components/CreatePost";
import PostCard from "@/components/PostCard";

// Dữ liệu mẫu ban đầu
const INITIAL_POSTS = [
  {
    id: "1",
    user_id: "demo-1",
    content: "Vừa tìm được quán cà phê này chill quá mọi người ơi! ☕️",
    image_url: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg",
    likes_count: 24,
    comments_count: 5,
    shares_count: 2,
    created_at: new Date(Date.now() - 3600000).toISOString(),
    profiles: {
      id: "demo-1",
      full_name: "Sarah Wilson",
      avatar_url: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg"
    }
  },
  {
    id: "2",
    user_id: "demo-2",
    content: "Hoàng hôn chiều nay đẹp mê hồn 🌅",
    image_url: "https://images.pexels.com/photos/36717/amazing-animal-beautiful-beautifull.jpg",
    likes_count: 89,
    comments_count: 12,
    shares_count: 8,
    created_at: new Date(Date.now() - 7200000).toISOString(),
    profiles: {
      id: "demo-2",
      full_name: "Mike Chen",
      avatar_url: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg"
    }
  }
];

export default function HomePage() {
  const [posts, setPosts] = useState<any[]>(INITIAL_POSTS);
  const { user, profile } = useAuth(); // Lấy user từ Context giả lập
  const router = useRouter();

  // Xử lý tạo bài viết mới
  const handlePostCreated = (newPostData: any) => {
    if (!user || !profile) return; // Đảm bảo đã đăng nhập

    const newPost = {
      id: Math.random().toString(36).substr(2, 9),
      user_id: user.id,
      content: newPostData.content,
      image_url: newPostData.image_url,
      likes_count: 0,
      comments_count: 0,
      shares_count: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      profiles: {
        id: user.id,
        full_name: profile.full_name,
        avatar_url: profile.avatar_url
      }
    };
    
    setPosts(prev => [newPost, ...prev]);
  };

  // Xử lý Like
  const handleLike = (postId: string) => {
    if (!user) {
        router.push('/auth/login');
        return;
    }
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, likes_count: post.likes_count + 1 } // Demo: cứ bấm là tăng
        : post
    ));
  };

  // Xử lý Comment
  const handleComment = (postId: string, content: string) => {
    if (!user) {
        router.push('/auth/login');
        return;
    }
    setPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, comments_count: post.comments_count + 1 }
        : post
    ));
    alert(`Đã bình luận: "${content}"`);
  };

  return (
    <div className="flex gap-6">
      {/* Left Sidebar */}
      <div className="hidden lg:block w-64 space-y-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          {user ? (
            <div className="flex items-center space-x-3 mb-4">
              <img
                src={profile?.avatar_url || "https://github.com/shadcn.png"}
                alt="Profile"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-semibold text-gray-900">{profile?.full_name}</h3>
                <p className="text-sm text-gray-600">Đang hoạt động</p>
              </div>
            </div>
          ) : (
            <div className="text-center">
                <p className="text-sm text-gray-500 mb-2">Bạn chưa đăng nhập</p>
                <button 
                    onClick={() => router.push('/auth/login')}
                    className="text-blue-600 hover:underline text-sm font-medium"
                >
                    Đăng nhập ngay
                </button>
            </div>
          )}
        </div>
        
        {/* Menu shortcut giả lập */}
        <div className="bg-white rounded-lg shadow-sm p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Lối tắt</h3>
            <div className="space-y-2 text-sm text-gray-700">
                <div className="p-2 hover:bg-gray-100 rounded cursor-pointer">👥 Bạn bè</div>
                <div className="p-2 hover:bg-gray-100 rounded cursor-pointer">wm Nhóm</div>
                <div className="p-2 hover:bg-gray-100 rounded cursor-pointer">🏪 Marketplace</div>
            </div>
        </div>
      </div>

      {/* Main Feed */}
      <div className="flex-1 max-w-2xl space-y-6">
        {/* Chỉ hiện khung đăng bài nếu đã đăng nhập */}
        {user && (
            <CreatePostWrapper onPostCreated={handlePostCreated} user={user} profile={profile} />
        )}

        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
          />
        ))}
      </div>

      {/* Right Sidebar */}
      <div className="hidden xl:block w-80 space-y-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Được tài trợ</h3>
          <p className="text-sm text-gray-500">Chưa có quảng cáo.</p>
        </div>
      </div>
    </div>
  );
}

// Wrapper cho form đăng bài để xử lý logic giao diện cục bộ
function CreatePostWrapper({ onPostCreated, user, profile }: any) {
    const [content, setContent] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [showImageInput, setShowImageInput] = useState(false);

    const handleSubmit = (e: any) => {
        e.preventDefault();
        if(!content.trim()) return;
        onPostCreated({ content, image_url: imageUrl });
        setContent("");
        setImageUrl("");
        setShowImageInput(false);
    }

    return (
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
            <form onSubmit={handleSubmit}>
                <div className="flex items-start space-x-3 mb-4">
                    <img 
                        src={profile?.avatar_url || "https://github.com/shadcn.png"} 
                        className="w-10 h-10 rounded-full object-cover" 
                    />
                    <div className="flex-1">
                        <textarea 
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder={`Bạn đang nghĩ gì thế, ${profile?.full_name}?`}
                            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                            rows={3}
                        />
                    </div>
                </div>
                
                {showImageInput && (
                    <div className="mb-4 ml-13 pl-13">
                        <input 
                            type="text" 
                            placeholder="Dán liên kết ảnh vào đây..." 
                            className="w-full p-2 border border-gray-300 rounded text-sm"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                        />
                    </div>
                )}

                <div className="flex justify-between border-t pt-3 items-center">
                    <button 
                        type="button"
                        onClick={() => setShowImageInput(!showImageInput)}
                        className="text-gray-500 hover:bg-gray-100 px-3 py-2 rounded text-sm flex items-center gap-2"
                    >
                        📷 Ảnh/Video
                    </button>
                    <button 
                        type="submit" 
                        disabled={!content.trim()}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
                    >
                        Đăng
                    </button>
                </div>
            </form>
        </div>
    )
}