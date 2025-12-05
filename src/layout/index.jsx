import React from 'react'
import Header from '../Header'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div>
        <Header/>
        <Outlet/>
        <h1>footer</h1>
    </div>
  )
}

export default MainLayout