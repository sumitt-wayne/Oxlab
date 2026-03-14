import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, CheckCircle } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-white">
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
      </div>

      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-green-500/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center gap-2 bg-white border border-gray-200 shadow-sm text-gray-600 text-sm font-medium px-4 py-1.5 rounded-full mb-8">
          <span className="h-2 w-2 bg-green-500 rounded-full animate-pulse" />
          CTF-Style Security Training Platform
        </div>

        <h1 className="text-5xl sm:text-7xl font-bold text-gray-900 mb-6 leading-[1.1] tracking-tight">
          Learn. Exploit.<br />
          <span className="text-green-600">Master.</span>
        </h1>

        <p className="text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Practice real-world web vulnerabilities in isolated Docker environments. Build your bug bounty skills with hands-on CTF challenges.
        </p>

        <div className="flex items-center justify-center gap-4 mb-16">
          <Link href="/signup">
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 cursor-pointer gap-2 h-12 rounded-xl">
              Start Hacking Free
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/login">
            <Button size="lg" variant="outline" className="border-gray-200 text-gray-700 hover:bg-green-50 hover:text-green-700 hover:border-green-200 cursor-pointer h-12 rounded-xl">
              Sign In
            </Button>
          </Link>
        </div>

        {/* Feature Pills */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {['Docker Isolated Labs', 'Real CTF Flags', 'Points & Leaderboard', 'Achievement Badges', 'Free to Start'].map((f) => (
            <span key={f} className="flex items-center gap-1.5 text-sm text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-full shadow-sm">
              <CheckCircle className="h-3.5 w-3.5 text-green-500" />
              {f}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
