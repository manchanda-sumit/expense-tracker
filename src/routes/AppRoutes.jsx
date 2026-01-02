import React from 'react'
import { Route, Routes } from 'react-router'
import { Login } from "../app/auth/Login"
import Register from '../app/auth/Register'
function AppRoutes() {
  return (
    <Routes>
        <Route path={"/login"} element={<Login />} />
        <Route path={"/register"} element={<Register />} />
    </Routes>
  )
}

export default AppRoutes