import React from 'react'
import './about.css'
import profile_img from '../../assets/about_profile.png'

const about = () => {
    return (
        <div id='about' className='about'>
            <div className="about-title">
                <h1>About Me</h1>
            </div>
            <div className="about-sections">
                <div className="about-left">
                    <img src={profile_img} alt="" />
                </div>
                <div className="about-right">
                    <div className="about-para">
                        <p>My artwork ranges from using such tools as graphic pencils, gel pens and markers for drawing on paper, to paintings, where I have worked with many different mediums of paint - Oil paint, Acrylics, Grafitti Paint, Watercolour. Aside from traditional art, I have worked in a bit of graphical design, but more so - I do digital art of concepts of characters/animals. </p>
                    </div>
                    <div>
                        <div className="about-skills">
                            <div className="about-skill"><p>Painting</p><hr style={{ width: "60%" }} /></div>
                            <div className="about-skill"><p>Drawing</p><hr style={{ width: "80%" }} /></div>
                            <div className="about-skill"><p>Digital Art</p><hr style={{ width: "50%" }} /></div>


                        </div>
                    </div>
                </div>
            </div>
            <div className="about-achievements">
                <div className="about-achievement">
                    <h1>TO BE ADDED</h1>
                    <p>TO BE ADDED</p>
                </div>
                <hr /> 
                <div className="about-achievement">
                    <h1>TO BE ADDED</h1>
                    <p>TO BE ADDED</p>
                </div>
                <hr />
                    <div className="about-achievement">
                    <h1>TO BE ADDED</h1>
                    <p>TO BE ADDED</p> 
                </div>
            </div>
        </div>

    )
}

export default about
