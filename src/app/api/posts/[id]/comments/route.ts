import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const post_id = params.id

    const { data: comments, error } = await supabase
      .from('comments')
      .select(`
        *,
        profiles:user_id (
          id,
          full_name,
          avatar_url
        )
      `)
      .eq('post_id', post_id)
      .order('created_at', { ascending: true })

    if (error) throw error

    return NextResponse.json({ comments, success: true })
  } catch (error) {
    console.error('Error fetching comments:', error)
    return NextResponse.json(
      { error: 'Failed to fetch comments', success: false },
      { status: 500 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { content, user_id } = await request.json()
    const post_id = params.id

    if (!content || !user_id) {
      return NextResponse.json(
        { error: 'Content and user_id are required', success: false },
        { status: 400 }
      )
    }

    const { data: comment, error } = await supabase
      .from('comments')
      .insert([
        {
          post_id,
          user_id,
          content,
          created_at: new Date().toISOString(),
        }
      ])
      .select(`
        *,
        profiles:user_id (
          id,
          full_name,
          avatar_url
        )
      `)
      .single()

    if (error) throw error

    // Increment comments count
    const { error: updateError } = await supabase
      .from('posts')
      .update({ 
        comments_count: supabase.sql`comments_count + 1`,
        updated_at: new Date().toISOString()
      })
      .eq('id', post_id)

    if (updateError) throw updateError

    return NextResponse.json({ comment, success: true }, { status: 201 })
  } catch (error) {
    console.error('Error creating comment:', error)
    return NextResponse.json(
      { error: 'Failed to create comment', success: false },
      { status: 500 }
    )
  }
}