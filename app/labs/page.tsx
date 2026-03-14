import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import Navbar from '@/components/navbar'
import LabsFilter from '@/components/labs-filter'
import { FlaskConical } from 'lucide-react'

export default async function LabsPage() {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Parallel queries
  const [profileRes, labsRes, submissionsRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('labs').select('*').eq('is_active', true).order('difficulty', { ascending: true }),
    supabase.from('submissions').select('lab_id').eq('user_id', user.id).eq('status', 'correct'),
  ])

  const profile = profileRes.data
  const labs = labsRes.data || []
  const solvedLabIds = new Set(submissionsRes.data?.map(s => s.lab_id) || [])

  const easyCount = labs.filter(l => l.difficulty === 'Easy').length
  const mediumCount = labs.filter(l => l.difficulty === 'Medium').length
  const hardCount = labs.filter(l => l.difficulty === 'Hard').length
  const easySolved = labs.filter(l => l.difficulty === 'Easy' && solvedLabIds.has(l.id)).length
  const mediumSolved = labs.filter(l => l.difficulty === 'Medium' && solvedLabIds.has(l.id)).length
  const hardSolved = labs.filter(l => l.difficulty === 'Hard' && solvedLabIds.has(l.id)).length

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar username={profile?.username || 'hacker'} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <FlaskConical className="h-6 w-6 text-green-600" />
            Labs
          </h1>
          <p className="text-gray-500 mt-1">
            {labs.length} labs available — {solvedLabIds.size} solved
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white border border-green-200 rounded-xl p-3 text-center">
            <p className="text-xs font-medium text-green-600 mb-1">Easy</p>
            <p className="text-xl font-bold text-green-700">{easySolved}/{easyCount}</p>
          </div>
          <div className="bg-white border border-yellow-200 rounded-xl p-3 text-center">
            <p className="text-xs font-medium text-yellow-600 mb-1">Medium</p>
            <p className="text-xl font-bold text-yellow-700">{mediumSolved}/{mediumCount}</p>
          </div>
          <div className="bg-white border border-red-200 rounded-xl p-3 text-center">
            <p className="text-xs font-medium text-red-600 mb-1">Hard</p>
            <p className="text-xl font-bold text-red-700">{hardSolved}/{hardCount}</p>
          </div>
        </div>

        <LabsFilter labs={labs} solvedLabIds={solvedLabIds} />
      </main>
    </div>
  )
}
