'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Lightbulb, Lock, Unlock, Loader2 } from 'lucide-react'

interface Hint {
  id: string
  content: string
  cost: number
  order_num: number
}

interface HintsSectionProps {
  hints: Hint[]
  purchasedHintIds: Set<string>
  userPoints: number
}

export default function HintsSection({ hints, purchasedHintIds, userPoints }: HintsSectionProps) {
  const router = useRouter()
  const [purchasing, setPurchasing] = useState<string | null>(null)
  const [error, setError] = useState('')
  const [localPurchased, setLocalPurchased] = useState<Set<string>>(new Set(purchasedHintIds))

  async function handlePurchase(hintId: string, cost: number) {
    if (userPoints < cost) {
      setError('Not enough points to purchase this hint!')
      return
    }

    setPurchasing(hintId)
    setError('')

    try {
      const res = await fetch('/api/purchase-hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ hintId }),
      })

      const data = await res.json()

      if (data.success) {
        setLocalPurchased(prev => new Set([...prev, hintId]))
        router.refresh()
      } else {
        setError(data.message || 'Failed to purchase hint')
      }
    } catch {
      setError('Something went wrong')
    } finally {
      setPurchasing(null)
    }
  }

  if (!hints || hints.length === 0) return null

  return (
    <Card className="border border-gray-200 shadow-sm rounded-2xl">
      <CardHeader>
        <CardTitle className="text-gray-900 text-base flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-yellow-500" />
          Hints
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-2">
            <p className="text-red-600 text-xs">{error}</p>
          </div>
        )}
        {hints.map((hint) => {
          const isPurchased = localPurchased.has(hint.id)
          const isLoading = purchasing === hint.id
          const canAfford = userPoints >= hint.cost

          return (
            <div key={hint.id} className={`rounded-xl p-3 border ${
              isPurchased
                ? 'bg-green-50 border-green-200'
                : 'bg-gray-50 border-gray-200'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-1.5">
                  {isPurchased ? (
                    <Unlock className="h-3.5 w-3.5 text-green-600" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-gray-400" />
                  )}
                  <p className="text-xs font-semibold text-gray-600">Hint {hint.order_num}</p>
                </div>
                {!isPurchased && (
                  <span className="text-xs text-yellow-600 font-semibold">-{hint.cost} pts</span>
                )}
              </div>

              {isPurchased ? (
                <p className="text-sm text-gray-700 leading-relaxed">{hint.content}</p>
              ) : (
                <div className="space-y-2">
                  <p className="text-sm text-gray-400 italic">Purchase to reveal this hint</p>
                  <Button
                    size="sm"
                    onClick={() => handlePurchase(hint.id, hint.cost)}
                    disabled={isLoading || !canAfford}
                    className={`w-full text-xs cursor-pointer rounded-lg ${
                      canAfford
                        ? 'bg-yellow-500 hover:bg-yellow-600 text-white'
                        : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    }`}
                  >
                    {isLoading ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : canAfford ? (
                      `Unlock for ${hint.cost} pts`
                    ) : (
                      'Not enough points'
                    )}
                  </Button>
                </div>
              )}
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
