import React from 'react'
import './Footer.css'


const Footer = () => {
  return (
    <div className='footer'>
        <div id='contact'   className="footer-top">
            <div className="footer-top-left">
                <p>To be added</p>
            </div>
            <div className="footer-top-right">
                <div className="footer-email-input">
                    <input type="email" placeholder="Enter your email" />
                </div>
                <div className="footer-subscribe">Subscribe</div>
            </div>
        </div>
        <hr />
        <div className="footer-bottom">
            <p className="footer-bottom-left">© 2026 ALL RIGHTS RESERVED</p>
            <div className="footer-bottom-right">
                <p>Term of Services</p>
                <p>Privacy Policy</p>
                <p>Connect with me</p>
            </div>
        </div>
    </div>
  )
}

export default Footer
