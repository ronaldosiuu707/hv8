import React from 'react'

export default function Newsletter() {
  return (
    <section className="newsletter" id="contact">
      <h2>Subscribe to get the latest news<br />about us</h2>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
        <br />
        eiusmod tempor incididunt ut labore et dolore.
      </p>

      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <span>✉</span>
          <input type="email" placeholder="Enter your email" required />
        </div>
        <button type="submit">Register</button>
      </form>
    </section>
  )
}
