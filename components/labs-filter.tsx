'use client'

import { useState } from 'react'
import LabCard from '@/components/lab-card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Search, X } from 'lucide-react'
import { Lab } from '@/types/database'

interface LabsFilterProps {
  labs: Lab[]
  solvedLabIds: Set<string>
}

const categories = ['All', 'SQL Injection', 'XSS', 'CSRF', 'File Upload', 'Command Injection']
const difficulties = ['All', 'Easy', 'Medium', 'Hard']

export default function LabsFilter({ labs, solvedLabIds }: LabsFilterProps) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [activeDifficulty, setActiveDifficulty] = useState('All')

  const filtered = labs.filter(lab => {
    const matchSearch = lab.title.toLowerCase().includes(search.toLowerCase()) ||
      lab.description.toLowerCase().includes(search.toLowerCase())
    const matchCategory = activeCategory === 'All' || lab.category === activeCategory
    const matchDifficulty = activeDifficulty === 'All' || lab.difficulty === activeDifficulty
    return matchSearch && matchCategory && matchDifficulty
  })

  const difficultyColor: Record<string, string> = {
    All: 'bg-gray-100 text-gray-700 hover:bg-gray-200',
    Easy: 'bg-green-100 text-green-700 hover:bg-green-200',
    Medium: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200',
    Hard: 'bg-red-100 text-red-700 hover:bg-red-200',
  }

  return (
    <div>
      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          placeholder="Search labs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-9 h-11 border-gray-200 focus:border-green-500"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Difficulty Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {difficulties.map((diff) => (
          <button
            key={diff}
            onClick={() => setActiveDifficulty(diff)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              activeDifficulty === diff
                ? 'ring-2 ring-offset-1 ring-green-500 ' + difficultyColor[diff]
                : difficultyColor[diff]
            }`}
          >
            {diff}
          </button>
        ))}
      </div>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-4">
        Showing <span className="font-semibold text-gray-900">{filtered.length}</span> of {labs.length} labs
        {search && <span> for "<span className="text-green-600">{search}</span>"</span>}
      </p>

      {/* Labs Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((lab) => (
            <LabCard
              key={lab.id}
              lab={lab}
              isSolved={solvedLabIds.has(lab.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Search className="h-10 w-10 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400 font-medium">No labs found</p>
          <p className="text-gray-300 text-sm mt-1">Try different search terms or filters</p>
        </div>
      )}
    </div>
  )
}
