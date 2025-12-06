import React from 'react'
export default function Footer(){
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} Prashraya Welfare Foundation. All rights reserved.</div>
        <div>contact@prashraya.org | +91 6264 803 084</div>
      </div>
    </footer>
  )
}