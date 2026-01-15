import React from 'react'
import Navbar from './Components/Navbar/navbar'
import Hero from './Components/Hero/hero'
import About from './Components/About/about'
import Mywork from './Components/MyWork/Mywork'
import Contact from './Components/Contact/contact'
import Footer from './Components/Footer/Footer'
import backgroundImage from './assets/backgroundimage.png'
import './Components/background.css'


const App = () => {
  return (
        <div
      className="app-bg"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <Navbar/>
      <Hero/>
      <About/>
      <Mywork/>
      <Contact/>
      <Footer/>

    </div>
  )
}

export default App
