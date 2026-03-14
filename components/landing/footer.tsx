import { Shield } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-green-600" />
            <span className="font-bold text-gray-900">0xLab</span>
          </div>
          <p className="text-sm text-gray-400">Learn. Exploit. Master.</p>
        </div>
      </div>
    </footer>
  )
}
