import { createServerSupabaseClient } from '@/lib/supabase-server'

export default async function Stats() {
  const supabase = await createServerSupabaseClient()

  const [usersRes, labsRes, submissionsRes] = await Promise.all([
    supabase.from('profiles').select('id', { count: 'exact' }),
    supabase.from('labs').select('id', { count: 'exact' }).eq('is_active', true),
    supabase.from('submissions').select('id', { count: 'exact' }).eq('status', 'correct'),
  ])

  const userCount = usersRes.count || 0
  const labCount = labsRes.count || 0
  const solveCount = submissionsRes.count || 0

  const stats = [
    { value: `${userCount}+`, label: 'Registered Hackers' },
    { value: `${labCount}+`, label: 'Labs Available' },
    { value: `${solveCount}+`, label: 'Flags Captured' },
    { value: 'Docker', label: 'Isolated Labs' },
  ]

  return (
    <section className="border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
