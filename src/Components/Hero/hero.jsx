import React from 'react'
import './hero.css'
import profile_img from '../../assets/profile_img.png'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img} alt="" />
      <h1><span>Hi! I'm Leo.</span> Nice to meet you!</h1>
      <p>I am an artist in both traditional and digital media. Traditional mediums I work with are Oil colours, Acrylics and even some sculpting. Digitally, with a tablet.</p>
      <div className="hero-action"> 
      <div className="hero-connect"><AnchorLink className='anchor-link' offset={50} href='#contact'>Connect with me</AnchorLink></div>
      <div className="hero-resume"> My resume</div>
     </div> 
    </div> 
  )
}

export default hero
