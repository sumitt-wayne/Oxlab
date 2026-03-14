import { redirect, notFound } from 'next/navigation'
import { createServerSupabaseClient } from '@/lib/supabase-server'
import Navbar from '@/components/navbar'
import FlagSubmissionForm from '@/components/flag-submission-form'
import HintsSection from '@/components/hints-section'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Database, Code, Shield, Upload, Terminal, Star, CheckCircle, AlertTriangle, BookOpen, ArrowLeft, ExternalLink } from 'lucide-react'

const categoryConfig: Record<string, { icon: any; color: string; bg: string }> = {
  'SQL Injection': { icon: Database, color: 'text-blue-600', bg: 'bg-blue-50' },
  'XSS': { icon: Code, color: 'text-purple-600', bg: 'bg-purple-50' },
  'CSRF': { icon: Shield, color: 'text-orange-600', bg: 'bg-orange-50' },
  'File Upload': { icon: Upload, color: 'text-pink-600', bg: 'bg-pink-50' },
  'Command Injection': { icon: Terminal, color: 'text-red-600', bg: 'bg-red-50' },
}

const difficultyConfig: Record<string, { label: string; class: string }> = {
  Easy: { label: 'Easy', class: 'bg-green-100 text-green-700' },
  Medium: { label: 'Medium', class: 'bg-yellow-100 text-yellow-700' },
  Hard: { label: 'Hard', class: 'bg-red-100 text-red-700' },
}

export default async function LabPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createServerSupabaseClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  const { data: lab } = await supabase
    .from('labs')
    .select('*')
    .eq('id', id)
    .eq('is_active', true)
    .single()

  if (!lab) notFound()

  const { data: solvedSubmission } = await supabase
    .from('submissions')
    .select('id')
    .eq('user_id', user.id)
    .eq('lab_id', lab.id)
    .eq('status', 'correct')
    .single()

  const { data: hints } = await supabase
    .from('hints')
    .select('*')
    .eq('lab_id', lab.id)
    .order('order_num', { ascending: true })

  const { data: purchasedHints } = await supabase
    .from('user_hints')
    .select('hint_id')
    .eq('user_id', user.id)

  const purchasedHintIds = new Set(purchasedHints?.map(h => h.hint_id) || [])
  const isSolved = !!solvedSubmission
  const category = categoryConfig[lab.category] || { icon: Shield, color: 'text-gray-600', bg: 'bg-gray-50' }
  const Icon = category.icon
  const difficulty = difficultyConfig[lab.difficulty]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar username={profile?.username || 'hacker'} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Back Button */}
        <div className="mb-4">
          <Link href="/labs">
            <Button variant="ghost" size="sm" className="gap-2 cursor-pointer hover:bg-green-50 hover:text-green-700">
              <ArrowLeft className="h-4 w-4" />
              Back to Labs
            </Button>
          </Link>
        </div>

        {/* Header */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-6 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-2xl ${category.bg}`}>
                <Icon className={`h-6 w-6 ${category.color}`} />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-xs text-gray-400 font-medium">{lab.category}</p>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${difficulty.class}`}>
                    {difficulty.label}
                  </span>
                </div>
                <h1 className="text-2xl font-bold text-gray-900">{lab.title}</h1>
                <p className="text-gray-500 mt-1">{lab.description}</p>
              </div>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              <span className="flex items-center gap-1 text-yellow-600 font-bold text-lg">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                {lab.points} pts
              </span>
              {isSolved && (
                <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                  <CheckCircle className="h-3 w-3" />
                  Solved
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left - Instructions */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border border-gray-200 shadow-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <BookOpen className="h-5 w-5 text-green-600" />
                  Instructions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-600 leading-relaxed">{lab.description}</p>
                </div>
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex gap-3">
                  <AlertTriangle className="h-4 w-4 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-amber-700">Objective</p>
                    <p className="text-sm text-amber-600 mt-0.5">
                      Find the hidden flag in the format <code className="bg-amber-100 px-1 rounded font-mono text-xs">flag&#123;...&#125;</code> and submit it below.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Lab Environment */}
            <Card className="border border-gray-200 shadow-sm rounded-2xl">
              <CardHeader>
                <CardTitle className="text-gray-900 flex items-center gap-2">
                  <Terminal className="h-5 w-5 text-green-600" />
                  Lab Environment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-900 rounded-xl p-4 font-mono text-sm mb-4">
                  <p className="text-green-400">$ Lab instance running...</p>
                  <p className="text-gray-400 mt-1">
                    URL: <span className="text-white">{lab.docker_image || 'Not configured'}</span>
                  </p>
                  <p className="text-gray-400 mt-1">
                    Status: <span className="text-green-400">● Running</span>
                  </p>
                </div>
                {lab.docker_image && (
                  <a href={lab.docker_image} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full bg-green-600 hover:bg-green-700 text-white gap-2 cursor-pointer rounded-xl">
                      <ExternalLink className="h-4 w-4" />
                      Open Lab Environment
                    </Button>
                  </a>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right - Flag Submission + Hints */}
          <div className="space-y-6">
            <FlagSubmissionForm
              labId={lab.id}
              userId={user.id}
              isSolved={isSolved}
            />
            <HintsSection
              hints={hints || []}
              purchasedHintIds={purchasedHintIds}
              userPoints={profile?.points || 0}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
