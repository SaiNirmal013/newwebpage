import React from 'react'
export default function Navbar(){
  const [open,setOpen] = React.useState(false)
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <img src="/logo_123.png" alt="logo" className="logo" />
          <div>
            <h1>Prashraya Welfare Foundation</h1>
            <small>Empowering lives</small>
          </div>
        </div>

        <nav className={`main-nav ${open? 'open':''}`}>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#campaigns">Campaigns</a>
          <a href="#news">News</a>
          <a href="#contact">Contact</a>
          <a href="#donate" className="btn-primary">Donate</a>
        </nav>

        <button className="menu-btn" onClick={()=>setOpen(!open)}>☰</button>
      </div>
    </header>
  )
}