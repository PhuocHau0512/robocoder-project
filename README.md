# SocialConnect - Facebook-Like Social Media Platform

A modern, full-featured social media platform built with Next.js, TypeScript, Tailwind CSS, and Supabase. Features real-time interactions, user authentication, posts, comments, likes, friend connections, and more.

## 🚀 Features

### Core Social Media Features
- **User Authentication** - Sign up, sign in, and secure session management
- **User Profiles** - Customizable profiles with avatars, bio, and personal information
- **News Feed** - Real-time feed with posts from friends and connections
- **Post Creation** - Create posts with text content and images
- **Interactions** - Like, comment, and share posts with real-time updates
- **Friend System** - Send/accept friend requests, manage connections
- **Search** - Find users and posts across the platform
- **Notifications** - Real-time notifications for likes, comments, and friend requests

### Technical Features
- **Real-time Updates** - Live feed updates and notifications
- **Responsive Design** - Mobile-first design that works on all devices
- **Modern UI** - Clean, Facebook-inspired interface with smooth animations
- **Type Safety** - Full TypeScript implementation
- **Database Security** - Row Level Security (RLS) with Supabase
- **Performance Optimized** - Efficient queries and caching strategies

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Backend**: Supabase (PostgreSQL, Auth, Real-time)
- **Authentication**: Supabase Auth
- **Database**: PostgreSQL with Row Level Security
- **Deployment**: Vercel-ready

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- pnpm (recommended) or npm
- Supabase account (for production)

### Quick Start

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd socialconnect
   pnpm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   
   For demo purposes, the app works with placeholder Supabase credentials. For production, add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Run Development Server**
   ```bash
   pnpm run dev
   ```

4. **Open Application**
   Navigate to `http://localhost:3000`

## 🗄️ Database Setup (Production)

### Supabase Setup

1. **Create Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Copy your project URL and anon key

2. **Run Database Migration**
   - Go to Supabase Dashboard → SQL Editor
   - Copy and run the SQL from `scripts/init-db.sql`
   - This creates all tables, policies, and sample data

3. **Update Environment Variables**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
   ```

### Database Schema

```sql
-- Core Tables
profiles          # User profiles and information
posts            # User posts and content
comments         # Post comments
likes            # Post likes/reactions
friendships      # Friend connections and requests
notifications    # Real-time notifications
```

## 🎯 Usage

### Demo Account
For testing, use these demo credentials:
- **Email**: demo@socialconnect.com
- **Password**: demo123

### Key Features

1. **Authentication**
   - Sign up with email/password
   - Secure login with session management
   - Profile creation and customization

2. **Social Interactions**
   - Create posts with text and images
   - Like and comment on posts
   - Real-time feed updates
   - Friend requests and connections

3. **Discovery**
   - Search for users and content
   - Friend suggestions
   - Trending topics

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── auth/              # Authentication pages
│   ├── api/               # API routes
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── PostCard.tsx      # Post display component
│   └── CreatePost.tsx    # Post creation component
├── contexts/             # React contexts
│   └── AuthContext.tsx   # Authentication context
└── lib/                  # Utilities and configurations
    └── supabase.ts       # Supabase client and types
```

## 🔧 API Endpoints

### Posts
- `GET /api/posts` - Fetch posts feed
- `POST /api/posts` - Create new post
- `POST /api/posts/[id]/like` - Toggle post like
- `GET /api/posts/[id]/comments` - Get post comments
- `POST /api/posts/[id]/comments` - Add comment

### Friends
- `GET /api/friends` - Get friends/requests/suggestions
- `POST /api/friends` - Send/accept/decline friend requests

### Search
- `GET /api/search` - Search users and posts

## 🎨 Customization

### Styling
- Modify `tailwind.config.ts` for custom colors and themes
- Update components in `src/components/ui/` for design changes
- Customize layouts in `src/app/layout.tsx`

### Features
- Add new API endpoints in `src/app/api/`
- Create new components in `src/components/`
- Extend database schema in `scripts/init-db.sql`

## 🚀 Deployment

### Vercel (Recommended)
1. Push code to GitHub
2. Connect repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Environment Variables for Production
```env
NEXT_PUBLIC_SUPABASE_URL=your_production_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_production_anon_key
```

## 🔒 Security Features

- **Row Level Security (RLS)** - Database-level security policies
- **Authentication** - Secure user sessions with Supabase Auth
- **Input Validation** - Server-side validation for all inputs
- **CORS Protection** - Proper API security headers
- **SQL Injection Prevention** - Parameterized queries

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Check the documentation above
- Review the code comments
- Open an issue on GitHub

## 🎉 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Backend powered by [Supabase](https://supabase.com/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**SocialConnect** - Connecting people through modern web technology 🌐
