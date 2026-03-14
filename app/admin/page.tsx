import { redirect } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import Link from 'next/link'
import Navbar from '@/components/navbar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Shield, FlaskConical, Users, Plus, Pencil, Trash2, Star } from 'lucide-react'

export default async function AdminPage() {
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  if (profile?.role !== 'admin') redirect('/dashboard')

  const { data: labs } = await supabase
    .from('labs')
    .select('*')
    .order('created_at', { ascending: false })

  const { data: users } = await supabase
    .from('profiles')
    .select('*')
    .order('points', { ascending: false })

  const { data: submissions } = await supabase
    .from('submissions')
    .select('*')

  const totalSolved = submissions?.filter(s => s.status === 'correct').length || 0

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar username={profile?.username || 'admin'} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
              <Shield className="h-6 w-6 text-green-600" />
              Admin Panel
            </h1>
            <p className="text-gray-500 mt-1">Manage labs, users and platform settings</p>
          </div>
          <Link href="/admin/labs/new">
            <Button className="bg-green-600 hover:bg-green-700 text-white gap-2 cursor-pointer rounded-xl">
              <Plus className="h-4 w-4" />
              New Lab
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Labs</CardTitle>
              <FlaskConical className="h-4 w-4 text-green-500" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{labs?.length || 0}</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Users</CardTitle>
              <Users className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{users?.length || 0}</p>
            </CardContent>
          </Card>

          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-500">Total Solves</CardTitle>
              <Star className="h-4 w-4 text-yellow-500" />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-gray-900">{totalSolved}</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Labs Table */}
          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-gray-900 flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-green-600" />
                Labs
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100">
                {labs?.map((lab) => (
                  <div key={lab.id} className="flex items-center justify-between px-6 py-3">
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{lab.title}</p>
                      <p className="text-xs text-gray-400">{lab.category} • {lab.difficulty} • {lab.points}pts</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link href={`/admin/labs/${lab.id}/edit`}>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 cursor-pointer hover:bg-green-50 hover:text-green-700">
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                      <Link href={`/admin/labs/${lab.id}/delete`}>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0 cursor-pointer hover:bg-red-50 hover:text-red-600">
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Users Table */}
          <Card className="border border-gray-200 shadow-sm rounded-2xl">
            <CardHeader>
              <CardTitle className="text-gray-900 flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Users
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100">
                {users?.map((u, index) => (
                  <div key={u.id} className="flex items-center justify-between px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-7 w-7 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-xs font-bold text-gray-600">
                          {u.username?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{u.username}</p>
                        <p className="text-xs text-gray-400">{u.role}</p>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-gray-900 flex items-center gap-1">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-400" />
                      {u.points}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
