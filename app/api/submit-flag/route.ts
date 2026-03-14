import { NextRequest, NextResponse } from 'next/server'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import { createHash } from 'crypto'

// In-memory rate limiter
const rateLimitMap = new Map<string, { count: number; resetAt: number }>()

function checkRateLimit(userId: string): { allowed: boolean; remaining: number } {
  const now = Date.now()
  const windowMs = 60 * 1000 // 1 minute
  const maxAttempts = 5

  const record = rateLimitMap.get(userId)

  if (!record || now > record.resetAt) {
    rateLimitMap.set(userId, { count: 1, resetAt: now + windowMs })
    return { allowed: true, remaining: maxAttempts - 1 }
  }

  if (record.count >= maxAttempts) {
    return { allowed: false, remaining: 0 }
  }

  record.count++
  return { allowed: true, remaining: maxAttempts - record.count }
}

export async function POST(request: NextRequest) {
  try {
    const { labId, flag } = await request.json()

    if (!labId || !flag) {
      return NextResponse.json({ correct: false, message: 'Missing required fields' }, { status: 400 })
    }

    if (!flag.startsWith('flag{') || !flag.endsWith('}')) {
      return NextResponse.json({ correct: false, message: 'Invalid flag format. Use flag{...}' }, { status: 400 })
    }

    const supabase = await createServerSupabaseClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ correct: false, message: 'Unauthorized' }, { status: 401 })
    }

    // Rate limiting
    const { allowed, remaining } = checkRateLimit(user.id)
    if (!allowed) {
      return NextResponse.json({
        correct: false,
        message: 'Too many attempts! Please wait 1 minute before trying again.'
      }, { status: 429 })
    }

    // Check already solved
    const { data: existing } = await supabase
      .from('submissions')
      .select('id')
      .eq('user_id', user.id)
      .eq('lab_id', labId)
      .eq('status', 'correct')
      .single()

    if (existing) {
      return NextResponse.json({ correct: false, message: 'You already solved this lab!' }, { status: 400 })
    }

    // Get lab
    const { data: lab } = await supabase
      .from('labs')
      .select('flag_hash, points')
      .eq('id', labId)
      .single()

    if (!lab) {
      return NextResponse.json({ correct: false, message: 'Lab not found' }, { status: 404 })
    }

    // Hash submitted flag and compare
    const submittedHash = createHash('sha256').update(flag).digest('hex')
    const isCorrect = submittedHash === lab.flag_hash

    // Record submission
    await supabase.from('submissions').insert({
      user_id: user.id,
      lab_id: labId,
      submitted_flag: flag,
      status: isCorrect ? 'correct' : 'incorrect',
    })

    if (isCorrect) {
      // Add points to user
      const { data: profile } = await supabase
        .from('profiles')
        .select('points')
        .eq('id', user.id)
        .single()

      await supabase
        .from('profiles')
        .update({ points: (profile?.points || 0) + lab.points })
        .eq('id', user.id)

      // Check achievements
      await checkAchievements(supabase, user.id)

      return NextResponse.json({
        correct: true,
        message: `Correct flag! +${lab.points} points added.`
      })
    }

    return NextResponse.json({
      correct: false,
      message: `Wrong flag. Try again! (${remaining} attempts remaining this minute)`
    })

  } catch (error) {
    return NextResponse.json({ correct: false, message: 'Server error' }, { status: 500 })
  }
}

async function checkAchievements(supabase: any, userId: string) {
  const { data: profile } = await supabase
    .from('profiles')
    .select('points')
    .eq('id', userId)
    .single()

  const { data: solved } = await supabase
    .from('submissions')
    .select('lab_id')
    .eq('user_id', userId)
    .eq('status', 'correct')

  const uniqueSolved = new Set(solved?.map((s: any) => s.lab_id) || [])

  const { data: achievements } = await supabase
    .from('achievements')
    .select('*')

  const { data: userAchievements } = await supabase
    .from('user_achievements')
    .select('achievement_id')
    .eq('user_id', userId)

  const earnedIds = new Set(userAchievements?.map((ua: any) => ua.achievement_id) || [])

  for (const achievement of achievements || []) {
    if (earnedIds.has(achievement.id)) continue

    let earned = false

    if (achievement.name === 'First Blood' && uniqueSolved.size >= 1) earned = true
    if (achievement.name === '1000 Points Club' && profile?.points >= 1000) earned = true
    if (achievement.name === 'Speed Demon' && uniqueSolved.size >= 1) earned = true

    if (earned) {
      await supabase.from('user_achievements').insert({
        user_id: userId,
        achievement_id: achievement.id,
      })
    }
  }
}
