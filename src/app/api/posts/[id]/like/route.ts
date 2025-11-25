import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { user_id } = await request.json()
    const post_id = params.id

    if (!user_id) {
      return NextResponse.json(
        { error: 'User ID is required', success: false },
        { status: 400 }
      )
    }

    // Check if already liked
    const { data: existingLike } = await supabase
      .from('likes')
      .select('id')
      .eq('post_id', post_id)
      .eq('user_id', user_id)
      .single()

    if (existingLike) {
      // Unlike - remove like
      const { error: deleteError } = await supabase
        .from('likes')
        .delete()
        .eq('post_id', post_id)
        .eq('user_id', user_id)

      if (deleteError) throw deleteError

      // Decrement likes count
      const { error: updateError } = await supabase
        .from('posts')
        .update({ 
          likes_count: supabase.sql`likes_count - 1`,
          updated_at: new Date().toISOString()
        })
        .eq('id', post_id)

      if (updateError) throw updateError

      return NextResponse.json({ liked: false, success: true })
    } else {
      // Like - add like
      const { error: insertError } = await supabase
        .from('likes')
        .insert([
          {
            post_id,
            user_id,
            created_at: new Date().toISOString(),
          }
        ])

      if (insertError) throw insertError

      // Increment likes count
      const { error: updateError } = await supabase
        .from('posts')
        .update({ 
          likes_count: supabase.sql`likes_count + 1`,
          updated_at: new Date().toISOString()
        })
        .eq('id', post_id)

      if (updateError) throw updateError

      return NextResponse.json({ liked: true, success: true })
    }
  } catch (error) {
    console.error('Error toggling like:', error)
    return NextResponse.json(
      { error: 'Failed to toggle like', success: false },
      { status: 500 }
    )
  }
}