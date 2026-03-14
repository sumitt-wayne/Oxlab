'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, ArrowLeft, Loader2 } from 'lucide-react'
import { createHash } from 'crypto'

export default function NewLabPage() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [checking, setChecking] = useState(true)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    title: '',
    description: '',
    difficulty: 'Easy',
    category: 'SQL Injection',
    points: '100',
    flag: '',
    docker_image: '',
  })

  useEffect(() => {
    async function checkAdmin() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

      if (profile?.role !== 'admin') {
        router.push('/dashboard')
        return
      }
      setChecking(false)
    }
    checkAdmin()
  }, [])

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const flag_hash = createHash('sha256').update(form.flag).digest('hex')

    const { error } = await supabase.from('labs').insert({
      title: form.title,
      description: form.description,
      difficulty: form.difficulty,
      category: form.category,
      points: parseInt(form.points),
      flag_hash,
      docker_image: form.docker_image || null,
      is_active: true,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    router.push('/admin')
    router.refresh()
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-green-600" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 h-16">
            <Shield className="h-6 w-6 text-green-600" />
            <span className="text-lg font-bold text-gray-900">0xLab Admin</span>
          </div>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/admin">
            <Button variant="ghost" size="sm" className="gap-2 cursor-pointer hover:bg-green-50 hover:text-green-700">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Create New Lab</h1>
        </div>

        <Card className="border border-gray-200 shadow-sm rounded-2xl">
          <CardHeader>
            <CardTitle className="text-gray-900">Lab Details</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label className="text-gray-700 font-medium">Title</Label>
                <Input
                  name="title"
                  placeholder="SQL Injection Basics"
                  value={form.title}
                  onChange={handleChange}
                  required
                  className="border-gray-200 focus:border-green-500 h-11"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-medium">Description</Label>
                <textarea
                  name="description"
                  placeholder="Describe the lab objective..."
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-gray-700 font-medium">Category</Label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 bg-white"
                  >
                    <option>SQL Injection</option>
                    <option>XSS</option>
                    <option>CSRF</option>
                    <option>File Upload</option>
                    <option>Command Injection</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <Label className="text-gray-700 font-medium">Difficulty</Label>
                  <select
                    name="difficulty"
                    value={form.difficulty}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-green-500 bg-white"
                  >
                    <option>Easy</option>
                    <option>Medium</option>
                    <option>Hard</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-medium">Points</Label>
                <Input
                  name="points"
                  type="number"
                  placeholder="100"
                  value={form.points}
                  onChange={handleChange}
                  required
                  min="1"
                  className="border-gray-200 focus:border-green-500 h-11"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-medium">Flag</Label>
                <Input
                  name="flag"
                  placeholder="flag{your_flag_here}"
                  value={form.flag}
                  onChange={handleChange}
                  required
                  className="border-gray-200 focus:border-green-500 h-11 font-mono"
                />
                <p className="text-xs text-gray-400">Flag will be stored as SHA256 hash</p>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-700 font-medium">Docker Image <span className="text-gray-400 font-normal">(optional)</span></Label>
                <Input
                  name="docker_image"
                  placeholder="http://172.18.0.x"
                  value={form.docker_image}
                  onChange={handleChange}
                  className="border-gray-200 focus:border-green-500 h-11"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              <Button
                type="submit"
                disabled={loading}
                className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl cursor-pointer"
              >
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Create Lab'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
