import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from '../pages/Login'
import ProtectedRoute from './ProtectedRoute'
import Dashbourd from '../pages/Dashbourd'
import Layout from '../Layout/Layout'
import User from '../pages/User'
import Notfound from './Notfound'

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/Login" element={<Login />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashbourd />} />
          <Route path="/User" element={<User />} />
        </Route>
      </Route>

      <Route path="*" element={<Notfound />} />
    </Routes>
  )
}

export default AppRoutes