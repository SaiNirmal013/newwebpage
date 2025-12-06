import React from 'react'
export default function News(){
  return (
    <section id="news" className="container card">
      <h3>In The News</h3>
      <div className="news-grid">
        <article>
          <h4>Restart Edu campaign</h4>
          <small>21 Sep 2025</small>
          <p>We restarted the education sponsorship drive in 30 villages.</p>
        </article>
        <article>
          <h4>Pustak Daan Campaign</h4>
          <small>21 Sep 2025</small>
          <p>Book donation across schools.</p>
        </article>
      </div>
    </section>
  )
}