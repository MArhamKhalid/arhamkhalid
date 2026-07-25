import React from 'react'
import Proimg from '../img/arham3.png'
// import backgroundimg from '../img/background image.png'

export default function Home() {
  return (
    <>
    <section  className="home" id="home">
        <div  className="home-content">
            <h1>Hi, It's <span>Arham</span></h1>
            <h3  className="text-animation">And I'm a <span></span></h3>
            <p>My journey began with Aptech Institute, where I developed my skills in HTML5,CSS3,JavaScript,Bootstrap.

                On this website, you'll find a <b><a href="#Showcase">Showcase</a></b>(coming soon) section to see my previous project, which demonstrate my skills and enthusiasm. I'm always excited to explore new ideas and collaborations.
                
                Join me on this journey and let's see what we can achieve together!</p>

            <div  className="social-icons">
                <a href="https://www.linkedin.com/in/arhamkhalid2003/"   ><i  className='bx bxl-linkedin' ></i></a>
                <a href="/"   ><i  className='bx bxl-instagram-alt' ></i></a>
                <a href="https://www.facebook.com/"   ><i  className='bx bxl-facebook' ></i></a>
                <a href="https://github.com/arhamk12"   ><i  className='bx bxl-github' ></i></a>
            </div>

            <div  className="btn-group">
                <a href="./asessts/Arham's resume.pdf"     className="btn">Download CV</a>
            </div>
        </div>
        {/* <!-- From Uiverse.io by bhaveshxrawat -->  */}
        <div  className="img-home">
            <div  className="main-img">
                <img src={Proimg} alt='Profile img' />
            </div>
        </div>
            {/* <!-- <div  className="home-img">
                <img src="./asessts/img/arham3.png"  className="img2">
            </div> --> */}
            
    </section >
    
    </>
  )
}
