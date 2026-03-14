'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Shield, ArrowLeft, Loader2, Trash2, AlertTriangle } from 'lucide-react'

export default function DeleteLabPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [labId, setLabId] = useState('')
  const [lab, setLab] = useState<any>(null)

  useEffect(() => {
    async function fetchLab() {
      const { id } = await params
      setLabId(id)
      const { data } = await supabase
        .from('labs')
        .select('*')
        .eq('id', id)
        .single()
      setLab(data)
      setFetching(false)
    }
    fetchLab()
  }, [])

  async function handleDelete() {
    setLoading(true)

    await supabase.from('submissions').delete().eq('lab_id', labId)
    await supabase.from('hints').delete().eq('lab_id', labId)
    await supabase.from('labs').delete().eq('id', labId)

    router.push('/admin')
    router.refresh()
  }

  if (fetching) {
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

      <main className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link href="/admin">
            <Button variant="ghost" size="sm" className="gap-2 cursor-pointer hover:bg-green-50 hover:text-green-700">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Delete Lab</h1>
        </div>

        <Card className="border border-red-200 shadow-sm rounded-2xl">
          <CardHeader>
            <CardTitle className="text-red-600 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Confirm Deletion
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-sm text-red-700 font-medium">You are about to delete:</p>
              <p className="text-lg font-bold text-red-900 mt-1">{lab?.title}</p>
              <p className="text-xs text-red-500 mt-1">{lab?.category} • {lab?.difficulty} • {lab?.points}pts</p>
            </div>

            <p className="text-sm text-gray-500">
              This will permanently delete the lab and all associated submissions and hints. This action cannot be undone.
            </p>

            <div className="flex gap-3">
              <Link href="/admin" className="flex-1">
                <Button
                  variant="outline"
                  className="w-full border-gray-200 cursor-pointer"
                >
                  Cancel
                </Button>
              </Link>
              <Button
                onClick={handleDelete}
                disabled={loading}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white cursor-pointer gap-2"
              >
                {loading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
