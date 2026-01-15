import React, { useState } from 'react'
import './contact.css'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'

const Contact = () => {
  const [result, setResult] = useState("")

  const onSubmit = async (event) => {
    event.preventDefault()
    const formData = new FormData(event.target)
    formData.append("access_key", "8036216f-ac2d-4e7c-87f7-8eef534f00ff")

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    })

    const data = await response.json()
    setResult(data.success ? "Message sent successfully!" : "Something went wrong.")
    if (data.success) event.target.reset()
  }

  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Get in touch</h1>
      </div>

      <div className="contact-section">
        <div className="contact-left">
          <h1>Let's talk</h1>
          <p>I'm currently available</p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="" />
              <p>leo.saudens@outlook.com</p>
            </div>

            <div className="contact-detail">
              <img src={call_icon} alt="" />
              <p>+371 27491149</p>
            </div>

            <div className="contact-detail">
              <img src={location_icon} alt="" />
              <p>Riga, Latvia</p>
            </div>
          </div>
        </div>

        <form className="contact-right" onSubmit={onSubmit}>
          <label>Your Name</label>
          <input type="text" name="name" placeholder="Enter your name" required />

          <label>Your Email</label>
          <input type="email" name="email" placeholder="Enter your email" required />

          <label>Write your message here</label>
          <textarea name="message" rows="8" placeholder="Enter your message" required />

          <button type="submit" className="contact-submit">
            Submit Now
          </button>

          {result && <p className="form-result">{result}</p>}
        </form>
      </div>
    </div>
  )
}

export default Contact