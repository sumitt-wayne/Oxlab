import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, ArrowLeft, Terminal } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Shield className="h-7 w-7 text-green-600" />
          <span className="text-xl font-bold text-gray-900">0xLab</span>
        </div>

        {/* Terminal style 404 */}
        <div className="bg-gray-900 rounded-2xl p-6 mb-8 text-left">
          <div className="flex items-center gap-2 mb-4">
            <div className="h-3 w-3 rounded-full bg-red-500" />
            <div className="h-3 w-3 rounded-full bg-yellow-500" />
            <div className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <div className="font-mono text-sm space-y-1">
            <p className="text-green-400">$ GET /this-page</p>
            <p className="text-red-400">Error: 404 Not Found</p>
            <p className="text-gray-400">The requested resource does not exist.</p>
            <p className="text-gray-400 mt-2">Status: <span className="text-yellow-400">404</span></p>
            <p className="text-gray-400">Path: <span className="text-white">not found</span></p>
            <p className="text-green-400 mt-2 animate-pulse">█</p>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Page Not Found</h1>
        <p className="text-gray-500 mb-8">
          The page you are looking for does not exist or has been moved.
        </p>

        <div className="flex items-center justify-center gap-3">
          <Link href="/dashboard">
            <Button className="bg-green-600 hover:bg-green-700 text-white gap-2 cursor-pointer rounded-xl">
              <ArrowLeft className="h-4 w-4" />
              Go to Dashboard
            </Button>
          </Link>
          <Link href="/labs">
            <Button variant="outline" className="border-gray-200 gap-2 cursor-pointer rounded-xl hover:bg-green-50 hover:text-green-700 hover:border-green-200">
              <Terminal className="h-4 w-4" />
              Browse Labs
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
