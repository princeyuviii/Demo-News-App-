import React,{useEffect, useState} from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import NavBar from './Components/NavBar.jsx'
import Home from './Pages/Home.jsx'
import News from './Pages/News.jsx'
import Topics from './Pages/Topics.jsx'
import Weather from './Pages/Weather.jsx' 

export default function App() {
  return (
    <div >
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/topics" element={<Topics />} />
          <Route path="/weather" element={<Weather />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

