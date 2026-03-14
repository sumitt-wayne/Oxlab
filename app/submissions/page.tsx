import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import Navbar from '@/components/navbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Target, CheckCircle, XCircle, ChevronRight } from 'lucide-react'

export default async function SubmissionsPage() {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [profileRes, submissionsRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('submissions')
      .select('*, labs(id, title, category, difficulty, points)')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
  ])

  const profile = profileRes.data
  const submissions = submissionsRes.data || []

  const correctCount = submissions.filter(s => s.status === 'correct').length
  const incorrectCount = submissions.filter(s => s.status === 'incorrect').length
  const successRate = submissions.length > 0 ? Math.round((correctCount / submissions.length) * 100) : 0

  const difficultyColor: Record<string, string> = {
    Easy: 'bg-green-100 text-green-700',
    Medium: 'bg-yellow-100 text-yellow-700',
    Hard: 'bg-red-100 text-red-700',
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar username={profile?.username || 'hacker'} />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <Target className="h-6 w-6 text-blue-500" />
            Submission History
          </h1>
          <p className="text-gray-500 mt-1">All your flag submission attempts</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardContent className="pt-4 pb-4 text-center">
              <p className="text-2xl font-bold text-gray-900">{submissions.length}</p>
              <p className="text-xs text-gray-400 mt-1">Total Attempts</p>
            </CardContent>
          </Card>
          <Card className="border border-green-200 shadow-sm rounded-2xl bg-green-50">
            <CardContent className="pt-4 pb-4 text-center">
              <p className="text-2xl font-bold text-green-700">{correctCount}</p>
              <p className="text-xs text-green-500 mt-1">Correct Flags</p>
            </CardContent>
          </Card>
          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardContent className="pt-4 pb-4 text-center">
              <p className="text-2xl font-bold text-gray-900">{successRate}%</p>
              <p className="text-xs text-gray-400 mt-1">Success Rate</p>
            </CardContent>
          </Card>
        </div>

        {/* Submissions List */}
        <Card className="border border-gray-200 shadow-sm rounded-2xl">
          <CardHeader>
            <CardTitle className="text-gray-900 text-lg">All Submissions</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {submissions.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {submissions.map((sub: any) => (
                  <div key={sub.id} className="flex items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-3">
                      {sub.status === 'correct' ? (
                        <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-400 shrink-0" />
                      )}
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{sub.labs?.title}</p>
                        <p className="text-xs text-gray-400">
                          {sub.labs?.category} • {new Date(sub.created_at).toLocaleDateString('en', {
                            day: 'numeric', month: 'short', year: 'numeric',
                            hour: '2-digit', minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficultyColor[sub.labs?.difficulty]}`}>
                        {sub.labs?.difficulty}
                      </span>
                      <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                        sub.status === 'correct'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {sub.status === 'correct' ? '✓ Correct' : '✗ Wrong'}
                      </span>
                      <Link href={`/labs/${sub.labs?.id}`}>
                        <ChevronRight className="h-4 w-4 text-gray-400 hover:text-green-600 cursor-pointer" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <Target className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 font-medium">No submissions yet</p>
                <p className="text-gray-300 text-sm mt-1">Start solving labs!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
