import React from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import Carousel from './components/Carousel'
import Courses from './components/Courses'
import Carousel2 from './components/Carousel2'
import Card from './components/Card'
import AIReports from './components/AIReports'
import Spotlight from './components/Spotlight'

const App = () => {
  return (
    <div>
      <Header/>
      <Carousel/>
      <Courses/>
      <Carousel2/>
      <Card/>
      <AIReports/>
      <Spotlight/>
      <Footer/>
    </div>
  )
}

export default App
