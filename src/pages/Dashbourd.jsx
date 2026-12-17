import React from 'react'

const stats = [
  { label: 'Total Users', value: 128 },
  { label: 'Active Today', value: 34 },
  { label: 'New This Week', value: 12 },
]

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#1e1b4b] mb-6">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-white rounded-xl p-6 shadow-sm">
            <p className="text-gray-500">{s.label}</p>
            <p className="text-4xl font-bold text-[#1e1b4b] mt-2">{s.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Dashboard