import React from 'react'
import { BrowserRouter , Route, Routes } from 'react-router-dom'
import Form from '../components/form.jsx'
const AppRoute = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<h1>Home Page</h1>} />
            <Route path="/form" element={<Form/>} />
            <Route path="/contact" element={<h1>Contact Page</h1>} />
            <Route path="*" element={<h1>404 Not Found</h1>} />
        </Routes>
    </BrowserRouter>
  )
}

export default AppRoute
