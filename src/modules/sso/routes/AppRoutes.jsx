import React from 'react'
import { Routes, Route } from 'react-router-dom'   
import MainLayout from '../../../shared/layouts/MainLayout'

const AppRoutes = () => {
  return (
    <Routes>
       <Route element={<MainLayout />}>
            <Route path="/" element={<div>Home Page</div>} />
       </Route>

    </Routes>
  )
}

export default AppRoutes