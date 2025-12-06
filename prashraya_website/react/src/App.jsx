import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Campaigns from './components/Campaigns'
import News from './components/News'
import Donate from './components/Donate'
import Footer from './components/Footer'
export default function App(){
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <Campaigns />
        <News />
        <Donate />
      </main>
      <Footer />
    </div>
  )
}