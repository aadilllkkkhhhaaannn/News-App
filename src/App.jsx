import React from 'react'
import Navbar from './Componenets/Navbar'
import Home from './pages/Home'
import ThemeButton from './Componenets/ThemeButton'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import KalTak from './Router/KalTak'
import Entertainment from './Router/Entertainment'
import Sports from './Router/Sports'
import Politics from './Router/Politics'
import { NewsProvider } from './context/News/NewsContext'


const App = () => {
  return (

    <NewsProvider>
      
      <BrowserRouter>
          <Navbar />
         <Routes>
            <Route path='/KalTak' element={<KalTak/>} />
            <Route path='/' element={<KalTak/>} />
            <Route path='/Entertainment' element={<Entertainment/>} />
            <Route path='/Sports' element={<Sports/>} />
            <Route path="/Politics" element={<Politics/>}/>
         </Routes>
    </BrowserRouter>
      <Home />
      <ThemeButton />
      

    </NewsProvider>
    
  )
}

export default App


// 58ada894bd6c4be5b591128eeb38d5b7