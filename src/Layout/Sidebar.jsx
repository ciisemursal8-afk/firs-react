import React from 'react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Dashboard' },
  { to: '/User', label: 'Users' },
]

const Sidebar = () => {
  return (
    <aside className="w-60 bg-[#1e1b4b] text-white hidden md:flex flex-col">
      <div className="px-6 py-6 text-2xl font-semibold">MyApp</div>
      <nav className="flex flex-col gap-1 px-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end
            className={({ isActive }) =>
              `px-4 py-3 rounded-md transition-colors ${
                isActive ? 'bg-white/20 font-medium' : 'hover:bg-white/10'
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
