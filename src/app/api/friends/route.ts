import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const user_id = searchParams.get('user_id')
    const type = searchParams.get('type') || 'friends' // friends, requests, suggestions

    if (!user_id) {
      return NextResponse.json(
        { error: 'User ID is required', success: false },
        { status: 400 }
      )
    }

    let query = supabase.from('friendships')

    if (type === 'friends') {
      query = query
        .select(`
          *,
          friend_profile:friend_id (
            id,
            full_name,
            avatar_url,
            bio
          )
        `)
        .eq('user_id', user_id)
        .eq('status', 'accepted')
    } else if (type === 'requests') {
      query = query
        .select(`
          *,
          user_profile:user_id (
            id,
            full_name,
            avatar_url,
            bio
          )
        `)
        .eq('friend_id', user_id)
        .eq('status', 'pending')
    } else if (type === 'suggestions') {
      // Get suggested friends (users not already friends with)
      const { data: existingFriends } = await supabase
        .from('friendships')
        .select('friend_id')
        .eq('user_id', user_id)

      const excludeIds = existingFriends?.map(f => f.friend_id) || []
      excludeIds.push(user_id) // Exclude self

      const { data: suggestions, error } = await supabase
        .from('profiles')
        .select('id, full_name, avatar_url, bio')
        .not('id', 'in', `(${excludeIds.join(',')})`)
        .limit(10)

      if (error) throw error

      return NextResponse.json({ suggestions, success: true })
    }

    const { data, error } = await query

    if (error) throw error

    return NextResponse.json({ data, success: true })
  } catch (error) {
    console.error('Error fetching friends:', error)
    return NextResponse.json(
      { error: 'Failed to fetch friends', success: false },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const { user_id, friend_id, action } = await request.json()

    if (!user_id || !friend_id) {
      return NextResponse.json(
        { error: 'User ID and friend ID are required', success: false },
        { status: 400 }
      )
    }

    if (action === 'send_request') {
      // Send friend request
      const { data, error } = await supabase
        .from('friendships')
        .insert([
          {
            user_id,
            friend_id,
            status: 'pending',
            created_at: new Date().toISOString(),
          }
        ])
        .select()
        .single()

      if (error) throw error

      return NextResponse.json({ friendship: data, success: true }, { status: 201 })
    } else if (action === 'accept_request') {
      // Accept friend request
      const { error: updateError } = await supabase
        .from('friendships')
        .update({ status: 'accepted' })
        .eq('user_id', friend_id)
        .eq('friend_id', user_id)

      if (updateError) throw updateError

      // Create reciprocal friendship
      const { error: insertError } = await supabase
        .from('friendships')
        .insert([
          {
            user_id,
            friend_id,
            status: 'accepted',
            created_at: new Date().toISOString(),
          }
        ])

      if (insertError) throw insertError

      return NextResponse.json({ success: true })
    } else if (action === 'decline_request') {
      // Decline friend request
      const { error } = await supabase
        .from('friendships')
        .delete()
        .eq('user_id', friend_id)
        .eq('friend_id', user_id)

      if (error) throw error

      return NextResponse.json({ success: true })
    }

    return NextResponse.json(
      { error: 'Invalid action', success: false },
      { status: 400 }
    )
  } catch (error) {
    console.error('Error managing friendship:', error)
    return NextResponse.json(
      { error: 'Failed to manage friendship', success: false },
      { status: 500 }
    )
  }
}