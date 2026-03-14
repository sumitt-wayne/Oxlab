import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import Navbar from '@/components/navbar'
import DashboardCharts from '@/components/dashboard-charts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Trophy, FlaskConical, Star, Target } from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Parallel queries
  const [profileRes, submissionsRes, achievementsRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('submissions').select('*, labs(title, category, difficulty)').eq('user_id', user.id).order('created_at', { ascending: false }),
    supabase.from('user_achievements').select('*, achievements(name, description, icon)').eq('user_id', user.id),
  ])

  const profile = profileRes.data
  const allSubmissions = submissionsRes.data || []
  const userAchievements = achievementsRes.data

  const solvedSubmissions = allSubmissions.filter(s => s.status === 'correct')
  const uniqueSolvedLabs = [...new Set(solvedSubmissions.map(s => s.lab_id))]
  const recentSubmissions = allSubmissions.slice(0, 5)

  const solvedByCategory: Record<string, number> = {}
  solvedSubmissions.forEach((s: any) => {
    const cat = s.labs?.category || 'Unknown'
    if (!solvedByCategory[cat]) solvedByCategory[cat] = 0
    solvedByCategory[cat]++
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar username={profile?.username || 'hacker'} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900">
            Welcome back, <span className="text-green-600">{profile?.username}</span> 👋
          </h1>
          <p className="text-gray-500 mt-1">Here is your progress so far</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Points</CardTitle>
              <Star className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{profile?.points || 0}</p>
              <p className="text-xs text-gray-400 mt-1">Keep solving labs!</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Labs Solved</CardTitle>
              <FlaskConical className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{uniqueSolvedLabs.length}</p>
              <p className="text-xs text-gray-400 mt-1">Unique labs completed</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Achievements</CardTitle>
              <Trophy className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{userAchievements?.length || 0}</p>
              <p className="text-xs text-gray-400 mt-1">Badges earned</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Submissions</CardTitle>
              <Target className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{allSubmissions.length}</p>
              <p className="text-xs text-gray-400 mt-1">Total attempts</p>
            </CardContent>
          </Card>
        </div>

        <DashboardCharts
          submissions={allSubmissions}
          solvedByCategory={solvedByCategory}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-gray-900 text-lg">Recent Submissions</CardTitle>
            </CardHeader>
            <CardContent>
              {recentSubmissions.length > 0 ? (
                <div className="space-y-3">
                  {recentSubmissions.map((sub: any) => (
                    <div key={sub.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{sub.labs?.title}</p>
                        <p className="text-xs text-gray-400">{sub.labs?.category}</p>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        sub.status === 'correct'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {sub.status === 'correct' ? '✓ Solved' : '✗ Wrong'}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <FlaskConical className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">No submissions yet</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-gray-900 text-lg">Achievements</CardTitle>
            </CardHeader>
            <CardContent>
              {userAchievements && userAchievements.length > 0 ? (
                <div className="space-y-3">
                  {userAchievements.map((ua: any) => (
                    <div key={ua.achievement_id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                      <div className="h-8 w-8 bg-green-100 rounded-xl flex items-center justify-center">
                        <Trophy className="h-4 w-4 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{ua.achievements?.name}</p>
                        <p className="text-xs text-gray-400">{ua.achievements?.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Trophy className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-400 text-sm">No achievements yet</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
