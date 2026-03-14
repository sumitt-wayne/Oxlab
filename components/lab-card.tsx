import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, Star, ArrowRight, Database, Code, Shield, Upload, Terminal } from 'lucide-react'
import { Lab } from '@/types/database'

interface LabCardProps {
  lab: Lab
  isSolved: boolean
}

const categoryConfig: Record<string, { icon: any; color: string; bg: string }> = {
  'SQL Injection': { icon: Database, color: 'text-blue-600', bg: 'bg-blue-100' },
  'XSS': { icon: Code, color: 'text-purple-600', bg: 'bg-purple-100' },
  'CSRF': { icon: Shield, color: 'text-orange-600', bg: 'bg-orange-100' },
  'File Upload': { icon: Upload, color: 'text-pink-600', bg: 'bg-pink-100' },
  'Command Injection': { icon: Terminal, color: 'text-red-600', bg: 'bg-red-100' },
}

const difficultyConfig: Record<string, { label: string; class: string }> = {
  Easy: { label: 'Easy', class: 'bg-green-100 text-green-700' },
  Medium: { label: 'Medium', class: 'bg-yellow-100 text-yellow-700' },
  Hard: { label: 'Hard', class: 'bg-red-100 text-red-700' },
}

export default function LabCard({ lab, isSolved }: LabCardProps) {
  const category = categoryConfig[lab.category] || { icon: Shield, color: 'text-gray-600', bg: 'bg-gray-100' }
  const Icon = category.icon
  const difficulty = difficultyConfig[lab.difficulty]

  return (
    <Card className="border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 bg-white rounded-2xl overflow-hidden">
      <CardContent className="p-5">
        {/* Top Row */}
        <div className="flex items-start justify-between mb-4">
          <div className={`p-3 rounded-2xl ${category.bg}`}>
            <Icon className={`h-6 w-6 ${category.color}`} />
          </div>
          {isSolved ? (
            <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
              <CheckCircle className="h-3 w-3" />
              Solved
            </span>
          ) : (
            <span className={`text-xs font-semibold px-3 py-1 rounded-full ${difficulty.class}`}>
              {difficulty.label}
            </span>
          )}
        </div>

        {/* Category */}
        <p className="text-xs text-gray-400 font-medium mb-1">{lab.category}</p>

        {/* Title */}
        <h3 className="font-bold text-gray-900 text-lg leading-tight mb-2">{lab.title}</h3>

        {/* Description */}
        <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-5">{lab.description}</p>

        {/* Bottom Row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isSolved && (
              <span className={`text-xs font-semibold px-3 py-1 rounded-full ${difficulty.class}`}>
                {difficulty.label}
              </span>
            )}
            <span className="flex items-center gap-1 text-xs text-yellow-600 font-semibold">
              <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
              {lab.points} pts
            </span>
          </div>

          <Link href={`/labs/${lab.id}`}>
            <Button
              size="sm"
              className="gap-1.5 cursor-pointer bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl px-4"
            >
              {isSolved ? 'View' : 'Start'}
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
