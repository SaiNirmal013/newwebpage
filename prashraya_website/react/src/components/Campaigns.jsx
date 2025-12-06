import React from 'react'
const campaigns = [
  {id:1,title:'Shiksha Sponsor Campaign',desc:'Support a child\'s education',img:'/campaign1.jpg'},
  {id:2,title:'Paryavaran - Environment',desc:'Tree planting & awareness',img:'/campaign2.jpg'},
  {id:3,title:'Chikitsa - Health',desc:'Health camps & screenings',img:'/campaign3.jpg'}
]
export default function Campaigns(){
  return (
    <section id="campaigns" className="container">
      <h3>Our Campaigns</h3>
      <div className="grid">
        {campaigns.map(c=> (
          <article className="campaign" key={c.id}>
            <img src={c.img} alt={c.title} />
            <h4>{c.title}</h4>
            <p>{c.desc}</p>
            <a href="#donate" className="small-btn">Donate</a>
          </article>
        ))}
      </div>
    </section>
  )
}