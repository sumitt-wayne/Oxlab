'use client'

import { useState } from 'react'
import Link from 'next/link'
import { createClient } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Shield, ArrowRight, Loader2, ArrowLeft, CheckCircle } from 'lucide-react'

export default function ForgotPasswordPage() {
  const supabase = createClient()
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
      return
    }

    setSent(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-600 to-green-800 flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <Shield className="h-8 w-8 text-white" />
          <span className="text-2xl font-bold text-white tracking-tight">0xLab</span>
        </div>
        <div>
          <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
            Reset Your<br />Password.
          </h1>
          <p className="text-green-100 text-lg">
            We will send you a link to reset your password.
          </p>
        </div>
        <div className="flex gap-8">
          <div>
            <p className="text-3xl font-bold text-white">50+</p>
            <p className="text-green-200 text-sm">Labs Available</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">5</p>
            <p className="text-green-200 text-sm">Categories</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">CTF</p>
            <p className="text-green-200 text-sm">Style Challenges</p>
          </div>
        </div>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <Shield className="h-7 w-7 text-green-600" />
            <span className="text-xl font-bold text-gray-900">0xLab</span>
          </div>

          {sent ? (
            <div className="text-center">
              <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Check your email</h2>
              <p className="text-gray-500 mb-6">
                We sent a password reset link to <strong>{email}</strong>
              </p>
              <Link href="/login">
                <Button className="bg-green-600 hover:bg-green-700 text-white gap-2 cursor-pointer">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Login
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Forgot password?</h2>
                <p className="text-gray-500 mt-2">Enter your email to receive a reset link</p>
              </div>

              <Card className="border border-gray-200 shadow-sm">
                <CardContent className="pt-6">
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-gray-700 font-medium">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="h-11 border-gray-200 focus:border-green-500"
                      />
                    </div>

                    {error && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                        <p className="text-red-600 text-sm">{error}</p>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={loading}
                      className="w-full h-11 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg cursor-pointer"
                    >
                      {loading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <span className="flex items-center gap-2">
                          Send Reset Link <ArrowRight className="h-4 w-4" />
                        </span>
                      )}
                    </Button>
                  </form>
                </CardContent>
                <CardFooter className="pt-0">
                  <p className="text-gray-500 text-sm text-center w-full">
                    Remember your password?{' '}
                    <Link href="/login" className="text-green-600 hover:text-green-700 font-semibold">
                      Sign in
                    </Link>
                  </p>
                </CardFooter>
              </Card>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
