import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    const type = searchParams.get('type') || 'all' // all, users, posts

    if (!query) {
      return NextResponse.json(
        { error: 'Search query is required', success: false },
        { status: 400 }
      )
    }

    const results: any = {}

    if (type === 'all' || type === 'users') {
      // Search users
      const { data: users, error: usersError } = await supabase
        .from('profiles')
        .select('id, full_name, avatar_url, bio')
        .ilike('full_name', `%${query}%`)
        .limit(10)

      if (usersError) throw usersError
      results.users = users
    }

    if (type === 'all' || type === 'posts') {
      // Search posts
      const { data: posts, error: postsError } = await supabase
        .from('posts')
        .select(`
          *,
          profiles:user_id (
            id,
            full_name,
            avatar_url
          )
        `)
        .ilike('content', `%${query}%`)
        .order('created_at', { ascending: false })
        .limit(10)

      if (postsError) throw postsError
      results.posts = posts
    }

    return NextResponse.json({ results, success: true })
  } catch (error) {
    console.error('Error searching:', error)
    return NextResponse.json(
      { error: 'Search failed', success: false },
      { status: 500 }
    )
  }
}