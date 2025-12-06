import React from 'react'
export default function Hero(){
  return (
    <section id="home" className="hero container">
      <div className="hero-content">
        <h2>Join Aashraya & Let's Serve</h2>
        <p>A youth-led nonprofit working across states — education, health and more.</p>
        <div className="hero-actions">
          <a href="#join" className="btn">Join Today</a>
          <a href="#donate" className="btn-outline">Donate Now</a>
        </div>

        <ul className="stats">
          <li><strong>22+</strong><span>States & UTs</span></li>
          <li><strong>7M+</strong><span>Lives served</span></li>
        </ul>
      </div>
      <div className="hero-image"><img src="/hero.jpg" alt="hero"/></div>
    </section>
  )
}