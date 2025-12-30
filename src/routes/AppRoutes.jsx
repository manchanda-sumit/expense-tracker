import React from 'react'
import { Route, Routes } from 'react-router'
import { Login } from "../app/auth/Login"
function AppRoutes() {
  return (
    <Routes>
        <Route path={"/login"} element={<Login />} />
    </Routes>
  )
}

export default AppRoutes