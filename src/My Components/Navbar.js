import React from 'react'
import blackimg from '../img/logo_black_transparent.png'
// import whiteimg from '../img/logo_white_transparent.png'
import themeswitch from '../img/moon2.png'

export default function Navbar() {
    
  return (
    <>
    <header className="header">
        <a href="/home" className="logo"><img className="logos" src={blackimg} alt='portfolio-logo'/>
        </a>

        <nav className="navbar">
            <input type="checkbox" id="sidebar-active" />
            <label for="sidebar-active" className="open-sidebar-button">
                <i className='bx bx-menu' ></i>
            </label>
            <label id="overlay" for="sidebar-active"></label>
            <div className="links-container">
                
                <img  src={blackimg} className="logo_sidebar logos" alt='logo-black' />
                    
                
                <label for="sidebar-active" className="close-sidebar-button">
                    <i className='bx bx-x' ></i>
                </label>
            
                <a href="/home" className="active">Home</a>
                <a href="/Skills">Skills</a>
                <a href="/education">Education</a>
                <ul className="h-100">
                    <li className="dropdown-menu" >
                        <a href="/Showcase" className="Show">Showcase<i className='bx bx-chevron-down '></i></a>
                        <ul className="dropdown">
                            
                            <li><a href="/">Project</a></li>
                            <li><a href="/">Calculater</a></li>
                            <li><a href="/">Random Picker</a></li>
                            <li><a href="/">green</a></li>
                            
                        </ul>
                        
                    </li>
                </ul>
                <a href="/services" className="nav-anchor">Services</a>
                <a href="/contact"  className="nav-anchor">Contact</a>
                 <div className="sub-multi-themes">
                   
                <img src={themeswitch} id="themeswitch" alt='theme-black'/>
                <ul>
                     {/* <li className="dropdown-menu-themes" >  */}
                        <i className='bx bxs-cog bx-spin bx-rotate-90' id="multi-themes"></i>
                        
                    {/* </li> */}
                </ul>
                 </div>
                <div className="social-nav">
                    <a href="https://www.linkedin.com/in/arhamkhalid2003/"  ><i className='bx bxl-linkedin' ></i></a>
                    <a href="/"  ><i className='bx bxl-instagram-alt' ></i></a>
                    <a href="https://www.facebook.com/"  ><i className='bx bxl-facebook' ></i></a>
                    <a href="https://github.com/arhamk12"  ><i className='bx bxl-github' ></i></a>
                </div>
                <h4 className="website-version">Website Version is 13.7</h4>
                
            </div>
            
        </nav>
         
    </header>
    </>
  )
}
