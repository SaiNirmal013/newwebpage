import React from 'react'
export default function Donate(){
  const handleSubmit = (e)=>{
    e.preventDefault()
    const fd = new FormData(e.target)
    alert(`Demo: donation of ₹${fd.get('amount')} from ${fd.get('email')}`)
    // replace with real payment integration
  }
  return (
    <section id="donate" className="container donate card">
      <h3>Support a Campaign Today</h3>
      <form onSubmit={handleSubmit} className="form">
        <label>Email <input name="email" type="email" required/></label>
        <label>Amount (INR) <input name="amount" type="number" min="1" required/></label>
        <label>Message <textarea name="message"/></label>
        <button className="btn-primary" type="submit">Donate (Demo)</button>
      </form>
    </section>
  )
}