import React, { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import Sidebar from './Components/Sidebar/sidebar'
import Home from './Pages/Home/Home'
import Video from './Pages/Video/Video'
import './App.css'

const App = () => {
  const [sidebar, setSidebar] = useState(true);
    const [category, setCategory] = useState(0);

  return (
    <div>
      <Navbar setSidebar={setSidebar} />
      <Sidebar sidebar={sidebar} category={category} setCategory={setCategory} />

      <Routes>
        <Route path='/' element={<Home sidebar={sidebar} />} />
        <Route path='/video/:categoryId/:videoId' element={<Video />} />
      </Routes>
    </div>
  )
}

export default App
