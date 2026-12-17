import React from 'react'

const users = [
  { id: 1, name: 'Ahmed Ali', email: 'ahmed@gmail.com' },
  { id: 2, name: 'Hodan Yusuf', email: 'hodan@gmail.com' },
  { id: 3, name: 'Abdi Hassan', email: 'abdi@gmail.com' },
]

const User = () => {
  return (
    <div>
      <h1 className="text-2xl font-semibold text-[#1e1b4b] mb-6">Users</h1>
      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100 text-gray-600">
            <tr>
              <th className="px-6 py-3">#</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-gray-100">
                <td className="px-6 py-3">{u.id}</td>
                <td className="px-6 py-3">{u.name}</td>
                <td className="px-6 py-3">{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default User