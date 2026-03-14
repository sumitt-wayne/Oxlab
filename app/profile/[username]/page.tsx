import { redirect, notFound } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import Navbar from '@/components/navbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Trophy, Star, FlaskConical, Target, Database, Code, Shield, Upload, Terminal, Award, Pencil } from 'lucide-react'

const achievementIcons: Record<string, any> = {
  trophy: Trophy,
  database: Database,
  target: Target,
  award: Award,
  star: Star,
  zap: Terminal,
  'eye-off': Shield,
}

export default async function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: currentProfile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('username', username)
    .single()

  if (!profile) notFound()

  const isOwnProfile = user.id === profile.id

  const { data: solvedSubmissions } = await supabase
    .from('submissions')
    .select('lab_id, labs(title, category, difficulty, points)')
    .eq('user_id', profile.id)
    .eq('status', 'correct')

  const { data: userAchievements } = await supabase
    .from('user_achievements')
    .select('*, achievements(name, description, icon)')
    .eq('user_id', profile.id)

  const { data: allProfiles } = await supabase
    .from('profiles')
    .select('id, points')
    .order('points', { ascending: false })

  const rank = (allProfiles?.findIndex(p => p.id === profile.id) ?? -1) + 1
  const uniqueSolved = [...new Map(solvedSubmissions?.map(s => [s.lab_id, s]) || []).values()]

  const categoryCount: Record<string, number> = {}
  uniqueSolved.forEach((s: any) => {
    const cat = s.labs?.category || 'Unknown'
    categoryCount[cat] = (categoryCount[cat] || 0) + 1
  })

  const categoryIcons: Record<string, any> = {
    'SQL Injection': Database,
    'XSS': Code,
    'CSRF': Shield,
    'File Upload': Upload,
    'Command Injection': Terminal,
  }

  const difficultyColor: Record<string, string> = {
    Easy: 'bg-green-100 text-green-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    Hard: 'bg-red-100 text-red-700',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar username={currentProfile?.username || 'hacker'} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <Card className="border border-gray-200 shadow-sm rounded-2xl mb-6">
          <CardContent className="p-6">
            <div className="flex items-start justify-between gap-5">
              <div className="flex items-start gap-5">
                <div className="h-16 w-16 rounded-2xl bg-green-600 flex items-center justify-center shrink-0">
                  <span className="text-2xl font-bold text-white">
                    {profile.username?.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h1 className="text-2xl font-bold text-gray-900">{profile.username}</h1>
                    <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-0.5 rounded-full">
                      Rank #{rank}
                    </span>
                  </div>
                  <p className="text-gray-500 text-sm">{profile.bio || 'No bio yet.'}</p>
                </div>
              </div>
              {isOwnProfile && (
                <Link href="/profile/edit">
                  <Button variant="outline" size="sm" className="gap-2 cursor-pointer hover:bg-green-50 hover:text-green-700 hover:border-green-200 shrink-0">
                    <Pencil className="h-3.5 w-3.5" />
                    Edit Profile
                  </Button>
                </Link>
              )}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-1">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-400" />
                  {profile.points}
                </p>
                <p className="text-xs text-gray-400 mt-1">Total Points</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-1">
                  <FlaskConical className="h-5 w-5 text-green-500" />
                  {uniqueSolved.length}
                </p>
                <p className="text-xs text-gray-400 mt-1">Labs Solved</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-gray-900 flex items-center justify-center gap-1">
                  <Trophy className="h-5 w-5 text-purple-500" />
                  {userAchievements?.length || 0}
                </p>
                <p className="text-xs text-gray-400 mt-1">Achievements</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border border-gray-200 shadow-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <FlaskConical className="h-5 w-5 text-green-600" />
                  Solved Labs
                </CardTitle>
              </CardHeader>
              <CardContent>
                {uniqueSolved.length > 0 ? (
                  <div className="space-y-3">
                    {uniqueSolved.map((s: any) => {
                      const CatIcon = categoryIcons[s.labs?.category] || Shield
                      return (
                        <div key={s.lab_id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                          <div className="flex items-center gap-3">
                            <CatIcon className="h-4 w-4 text-gray-500" />
                            <div>
                              <p className="font-medium text-gray-900 text-sm">{s.labs?.title}</p>
                              <p className="text-xs text-gray-400">{s.labs?.category}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColor[s.labs?.difficulty]}`}>
                              {s.labs?.difficulty}
                            </span>
                            <span className="text-xs font-bold text-yellow-600">+{s.labs?.points}pts</span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <FlaskConical className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-400 text-sm">No labs solved yet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right */}
          <div className="space-y-6">
            <Card className="border border-gray-200 shadow-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-gray-900 text-base flex items-center gap-2">
                  <Trophy className="h-4 w-4 text-purple-500" />
                  Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                {userAchievements && userAchievements.length > 0 ? (
                  <div className="space-y-3">
                    {userAchievements.map((ua: any) => {
                      const AchIcon = achievementIcons[ua.achievements?.icon] || Trophy
                      return (
                        <div key={ua.achievement_id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                          <div className="h-8 w-8 bg-green-100 rounded-xl flex items-center justify-center shrink-0">
                            <AchIcon className="h-4 w-4 text-green-600" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{ua.achievements?.name}</p>
                            <p className="text-xs text-gray-400">{ua.achievements?.description}</p>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <Trophy className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-400 text-sm">No achievements yet</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {Object.keys(categoryCount).length > 0 && (
              <Card className="border border-gray-200 shadow-sm rounded-2xl">
                <CardHeader>
                  <CardTitle className="text-gray-900 text-base">Category Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {Object.entries(categoryCount).map(([cat, count]) => {
                      const CatIcon = categoryIcons[cat] || Shield
                      return (
                        <div key={cat} className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <CatIcon className="h-4 w-4 text-gray-400" />
                            <span className="text-sm text-gray-600">{cat}</span>
                          </div>
                          <span className="text-sm font-bold text-gray-900">{count}</span>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
