import React, { useState } from 'react'
import './navbar.css'
import logo from '../../assets/logo.png'
import underline from '../../assets/nav_underline.svg'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import menu_open from '../../assets/menu_open.svg'
import menu_close from '../../assets/menu_close.svg'

const Navbar = () => {
  const [menu, setMenu] = useState("home")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className='navbar'>
      <img src={logo} alt="logo" className="nav-logo" />

      {!isMenuOpen && (
        <img
          src={menu_open}
          alt="open menu"
          className='nav-mob-open'
          onClick={toggleMenu}
        />
      )}

      <ul className={`nav-menu ${isMenuOpen ? "active" : ""}`}>
        <img
          src={menu_close}
          alt="close menu"
          className="nav-mob-close"
          onClick={toggleMenu}
        />
        <li>
          <AnchorLink className='anchor-link' offset={50} href='#home'>
            <p onClick={() => { setMenu("home"); setIsMenuOpen(false) }}>Home</p>
          </AnchorLink>
          {menu === "home" && <img src={underline} alt='' />}
        </li>
        <li>
          <AnchorLink className='anchor-link' offset={50} href='#about'>
            <p onClick={() => { setMenu("about"); setIsMenuOpen(false) }}>About Me</p>
          </AnchorLink>
          {menu === "about" && <img src={underline} alt='' />}
        </li>
        <li>
          <AnchorLink className='anchor-link' offset={50} href='#portfolio'>
            <p onClick={() => { setMenu("portfolio"); setIsMenuOpen(false) }}>Work Portfolio</p>
          </AnchorLink>
          {menu === "portfolio" && <img src={underline} alt='' />}
        </li>
        <li>
          <AnchorLink className='anchor-link' offset={50} href='#contact'>
            <p onClick={() => { setMenu("contact"); setIsMenuOpen(false) }}>Contact</p>
          </AnchorLink>
          {menu === "contact" && <img src={underline} alt='' />}
        </li>
      </ul>

      <div className="nav-connect">
        <AnchorLink className='anchor-link' offset={50} href='#contact'>Connect With Me</AnchorLink>
      </div>
    </div>
  )
}

export default Navbar
