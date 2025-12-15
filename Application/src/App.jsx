import React from 'react'
import Home from './Component/Home.jsx'
import HeadBar from './Component/HeadBar.jsx'
import { Routes,Route } from 'react-router-dom'
import Sell from './Component/Sell.jsx'
import Load from './Component/Load.jsx'
import View from './Component/View.jsx'
import { Provider } from 'react-redux'
import store from './Component/Data/store.js'
import Update from './Component/Update.jsx'
import About from './Component/About.jsx'
function App() {

  return (
    
    <div>
    <HeadBar/>
    <Provider  store={store}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Sell" element={<Sell/>} />
      <Route path="/Load" element={<Load/>}/>
      <Route path="/View" element={<View/>} />
      <Route path="/update" element={<Update/>} />
      <Route path='/About' element={<About/>}/>
    </Routes>
    </Provider>
    </div>
  )
}

export default App
