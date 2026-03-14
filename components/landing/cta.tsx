import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="bg-green-600 rounded-3xl p-12 text-center relative overflow-hidden">
        {/* Grid */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '30px 30px'
        }} />
        <div className="relative">
          <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">Ready to Start Hacking?</h2>
          <p className="text-green-100 mb-8 text-lg max-w-xl mx-auto">
            Join security researchers and bug bounty hunters practicing real-world vulnerabilities.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-white text-green-700 hover:bg-green-50 font-semibold px-8 cursor-pointer gap-2 h-12 rounded-xl">
              Create Free Account
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
