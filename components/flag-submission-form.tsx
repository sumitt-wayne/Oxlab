'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Flag, CheckCircle, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

interface FlagSubmissionFormProps {
  labId: string
  userId: string
  isSolved: boolean
}

export default function FlagSubmissionForm({ labId, userId, isSolved }: FlagSubmissionFormProps) {
  const router = useRouter()
  const [flag, setFlag] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch('/api/submit-flag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ labId, userId, flag }),
      })

      const data = await res.json()

      if (data.correct) {
        toast.success('🎉 Correct Flag!', {
          description: data.message,
          duration: 5000,
        })
        router.refresh()
      } else if (res.status === 429) {
        toast.error('Rate Limited!', {
          description: data.message,
          duration: 5000,
        })
      } else {
        toast.error('Wrong Flag!', {
          description: data.message,
          duration: 3000,
        })
      }
    } catch {
      toast.error('Something went wrong. Try again.')
    } finally {
      setLoading(false)
      setFlag('')
    }
  }

  if (isSolved) {
    return (
      <Card className="border border-green-200 shadow-sm rounded-2xl bg-green-50">
        <CardContent className="pt-6 text-center">
          <CheckCircle className="h-10 w-10 text-green-500 mx-auto mb-3" />
          <p className="font-bold text-green-700 text-lg">Lab Solved!</p>
          <p className="text-green-600 text-sm mt-1">You have already completed this lab.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border border-gray-200 shadow-sm rounded-2xl">
      <CardHeader>
        <CardTitle className="text-gray-900 text-base flex items-center gap-2">
          <Flag className="h-4 w-4 text-green-600" />
          Submit Flag
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            type="text"
            placeholder="flag{...}"
            value={flag}
            onChange={(e) => setFlag(e.target.value)}
            required
            className="font-mono text-sm border-gray-200 focus:border-green-500"
          />
          <Button
            type="submit"
            disabled={loading || !flag}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl cursor-pointer"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              'Submit Flag'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
