import { Database, Code, Shield, Upload, Terminal, Trophy } from 'lucide-react'

const categories = [
  { icon: Database, title: 'SQL Injection', desc: 'Bypass authentication and extract sensitive data from databases.', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100' },
  { icon: Code, title: 'Cross-Site Scripting', desc: 'Inject malicious scripts into web pages viewed by other users.', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-100' },
  { icon: Shield, title: 'CSRF', desc: 'Trick users into performing unwanted actions on authenticated sites.', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
  { icon: Upload, title: 'File Upload', desc: 'Bypass file restrictions to upload and execute malicious files.', color: 'text-pink-600', bg: 'bg-pink-50', border: 'border-pink-100' },
  { icon: Terminal, title: 'Command Injection', desc: 'Execute arbitrary system commands through vulnerable inputs.', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
  { icon: Trophy, title: 'More Coming Soon', desc: 'New vulnerability categories and challenges added regularly.', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
]

export default function Categories() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="text-center mb-14">
        <p className="text-green-600 font-semibold text-sm mb-3 tracking-wide uppercase">Lab Categories</p>
        <h2 className="text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          Everything you need to<br />master web security
        </h2>
        <p className="text-gray-500 max-w-xl mx-auto">
          Practice the most common vulnerabilities found in real bug bounty programs and penetration tests.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat.title} className={`border ${cat.border} rounded-2xl p-6 bg-white hover:shadow-md transition-all duration-200 hover:-translate-y-0.5`}>
            <div className={`p-2.5 rounded-xl ${cat.bg} w-fit mb-4`}>
              <cat.icon className={`h-5 w-5 ${cat.color}`} />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">{cat.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{cat.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
