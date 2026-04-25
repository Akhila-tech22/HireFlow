import './Hero.css'

import React from 'react'

const Hero = () => {
  return (
    <div className="hero">
        <div className="hero-header">
        <h1>Jobster</h1>
        <div className="hero-header-middle">
           <ul>
            <li>Demos</li>
            <li>Find Jobs</li>
            <li>Companies</li>
            <li>Candidates</li>
            </ul>
        </div>
        <button className='sign-in'>Sign In</button>
        </div>
        <div className="hero-body">
            <div className="hero-left">
                <p>Find the perfect job for you</p>
                <h2>Search your career opportunity through 12,800 jobs</h2>
                <div className="hero-search">
                     <input type='text' placeholder='Job Title or Keyboard'/>
                        <button className="search-btn">
                    <i class="fa fa-search"></i>
                </button>
                </div>

                <div className="hero-popular">
                    <h3>Popular Searches</h3>
                    <div className="tags">
                        <ul>
                            <li>Desiger</li>
                            <li>Data Analities</li>
                            <li>Mern</li>
                            <li>Java</li>
                            <li>xxx</li>
                            <li>web</li>
                            <li>tech</li>
                            <li>software</li>
                            <li>Senior</li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="hero-right">
            <div className="card-1">
                <div className="main-card"><img src="/hero_image.jpg" alt="hero" /></div>
                <div className="second-card"></div>
                <div className="third-card"></div>
            </div>

           
            </div>
        </div>

    </div>
  )
}

export default Hero