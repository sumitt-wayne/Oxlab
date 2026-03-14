import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase-server'

export async function POST(request: NextRequest) {
  try {
    const { hintId } = await request.json()

    if (!hintId) {
      return NextResponse.json({ success: false, message: 'Missing hint ID' }, { status: 400 })
    }

    const supabase = await createServerSupabaseClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 })
    }

    // Check already purchased
    const { data: existing } = await supabase
      .from('user_hints')
      .select('hint_id')
      .eq('user_id', user.id)
      .eq('hint_id', hintId)
      .single()

    if (existing) {
      return NextResponse.json({ success: false, message: 'Hint already purchased!' }, { status: 400 })
    }

    // Get hint cost
    const { data: hint } = await supabase
      .from('hints')
      .select('cost')
      .eq('id', hintId)
      .single()

    if (!hint) {
      return NextResponse.json({ success: false, message: 'Hint not found' }, { status: 404 })
    }

    // Get user points
    const { data: profile } = await supabase
      .from('profiles')
      .select('points')
      .eq('id', user.id)
      .single()

    if (!profile || profile.points < hint.cost) {
      return NextResponse.json({ success: false, message: 'Not enough points!' }, { status: 400 })
    }

    // Deduct points
    await supabase
      .from('profiles')
      .update({ points: profile.points - hint.cost })
      .eq('id', user.id)

    // Record purchase
    await supabase
      .from('user_hints')
      .insert({ user_id: user.id, hint_id: hintId })

    return NextResponse.json({ success: true, message: 'Hint unlocked!' })

  } catch (error) {
    return NextResponse.json({ success: false, message: 'Server error' }, { status: 500 })
  }
}
