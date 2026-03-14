'use client'

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

interface DashboardChartsProps {
  submissions: any[]
  solvedByCategory: Record<string, number>
}

const COLORS = ['#16a34a', '#2563eb', '#9333ea', '#f97316', '#ef4444']

export default function DashboardCharts({ submissions, solvedByCategory }: DashboardChartsProps) {
  // Last 7 days activity
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    const dateStr = date.toISOString().split('T')[0]
    const label = date.toLocaleDateString('en', { weekday: 'short' })
    const count = submissions?.filter(s => s.created_at.startsWith(dateStr)).length || 0
    return { day: label, submissions: count }
  })

  // Category pie data
  const pieData = Object.entries(solvedByCategory).map(([name, value]) => ({
    name: name === 'SQL Injection' ? 'SQLi' : name === 'Command Injection' ? 'CMDi' : name === 'File Upload' ? 'Upload' : name,
    value
  }))

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Activity Chart */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Submission Activity</h3>
        <p className="text-xs text-gray-400 mb-4">Last 7 days</p>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={last7Days} barSize={24}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#9ca3af' }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: '#9ca3af' }}
              allowDecimals={false}
            />
            <Tooltip
              contentStyle={{
                background: '#fff',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              cursor={{ fill: '#f3f4f6' }}
            />
            <Bar dataKey="submissions" fill="#16a34a" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category Breakdown */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">Labs by Category</h3>
        <p className="text-xs text-gray-400 mb-4">Solved labs breakdown</p>
        {pieData.length > 0 ? (
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {pieData.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full" style={{ background: COLORS[index % COLORS.length] }} />
                    <span className="text-xs text-gray-600">{item.name}</span>
                  </div>
                  <span className="text-xs font-bold text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-44">
            <p className="text-gray-400 text-sm">Solve labs to see breakdown</p>
          </div>
        )}
      </div>
    </div>
  )
}
