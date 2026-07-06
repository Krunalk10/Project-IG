import React from 'react'
import Header from '../components/layouts/header/Header'
import{ Outlet} from 'react-router-dom'
import Footer from '../components/layouts/footer/Footer'

const MainLayout = () => {
  return (
    <>
    <Header />
    <main>
        <Outlet />
    </main>
    <Footer />
    </>
  )
}

export default MainLayout