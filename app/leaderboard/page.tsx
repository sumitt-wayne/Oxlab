import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import Navbar from '@/components/navbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Trophy, Medal, Star, FlaskConical } from 'lucide-react'

export default async function LeaderboardPage() {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Parallel queries
  const [profileRes, leaderboardRes, submissionsRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('profiles').select('id, username, points').order('points', { ascending: false }).limit(50),
    supabase.from('submissions').select('user_id, lab_id').eq('status', 'correct'),
  ])

  const profile = profileRes.data
  const leaderboard = leaderboardRes.data
  const allSubmissions = submissionsRes.data

  const solvedCountMap: Record<string, Set<string>> = {}
  allSubmissions?.forEach(s => {
    if (!solvedCountMap[s.user_id]) solvedCountMap[s.user_id] = new Set()
    solvedCountMap[s.user_id].add(s.lab_id)
  })

  const myRank = (leaderboard?.findIndex(u => u.id === user.id) ?? -1) + 1

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Trophy className="h-5 w-5 text-yellow-500" />
    if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />
    if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />
    return <span className="text-sm font-bold text-gray-400">#{rank}</span>
  }

  const getRankBg = (rank: number, isMe: boolean) => {
    if (isMe) return 'bg-green-50 border-green-200'
    if (rank === 1) return 'bg-yellow-50 border-yellow-200'
    if (rank === 2) return 'bg-gray-50 border-gray-200'
    if (rank === 3) return 'bg-amber-50 border-amber-200'
    return 'bg-white border-gray-100'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar username={profile?.username || 'hacker'} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            Leaderboard
          </h1>
          <p className="text-gray-500 mt-1">Top hackers ranked by points</p>
        </div>

        {myRank > 0 && (
          <Card className="border border-green-200 bg-green-50 shadow-sm rounded-2xl mb-6">
            <CardContent className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-green-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">#{myRank}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{profile?.username}</p>
                    <p className="text-xs text-gray-500">Your current rank</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="font-bold text-gray-900 flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-400" />
                      {profile?.points} pts
                    </p>
                    <p className="text-xs text-gray-500">
                      {solvedCountMap[user.id]?.size || 0} labs solved
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="border border-gray-200 shadow-sm rounded-2xl">
          <CardHeader>
            <CardTitle className="text-gray-900 text-lg">Rankings</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-gray-100">
              {leaderboard?.map((u, index) => {
                const rank = index + 1
                const isMe = u.id === user.id
                const solved = solvedCountMap[u.id]?.size || 0

                return (
                  <div
                    key={u.id}
                    className={`flex items-center justify-between px-6 py-4 border ${getRankBg(rank, isMe)}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-8 flex items-center justify-center">
                        {getRankIcon(rank)}
                      </div>
                      <div className="h-9 w-9 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-sm font-bold text-gray-600">
                          {u.username?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className={`font-semibold ${isMe ? 'text-green-700' : 'text-gray-900'}`}>
                          {u.username} {isMe && <span className="text-xs font-normal text-green-600">(you)</span>}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right hidden sm:block">
                        <p className="text-xs text-gray-400">Labs Solved</p>
                        <p className="font-semibold text-gray-900 flex items-center gap-1 justify-end">
                          <FlaskConical className="h-3 w-3 text-green-500" />
                          {solved}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-400">Points</p>
                        <p className="font-bold text-gray-900 flex items-center gap-1 justify-end">
                          <Star className="h-3 w-3 text-yellow-500 fill-yellow-400" />
                          {u.points}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
