import React, { useEffect } from 'react';

export default function Skills() {
    
    useEffect(() => {
    let evaluated = false;

    const Evaluate = () => {
        const toEval = document.querySelectorAll(".numbers");

        evaluated = true;

        toEval.forEach((elem) => {
            let points = "";

            const circleElement =
                elem.parentNode.parentNode.children[0];

            const totalValue = Number(
                circleElement.getAttribute("data-percent")
            );

            const dots = 100;
            const rotate = 360 / dots;

            for (let i = 0; i < dots; i++) {
                points += `<div class="points" style="--i:${i}; --rot:${rotate}deg"></div>`;
            }

            circleElement.innerHTML = points;

            let count = 0;

            const interval = setInterval(() => {
                if (count >= totalValue) {
                    clearInterval(interval);
                } else {
                    count++;

                    circleElement.children[count - 1].classList.add("marked");

                    elem.innerHTML = count + "%";
                }
            }, 50);
        });

        const progress = document.querySelectorAll(".progress-bar");

        progress.forEach((elem) => {
            const target = Number(
                elem.querySelector(".progress").dataset.count
            );

            let count = 0;

            const interval = setInterval(() => {
                if (count >= target) {
                    clearInterval(interval);
                } else {
                    count++;

                    elem.querySelector(".percentage").innerHTML =
                        count + "%";

                    elem.querySelector(".progress").style.width =
                        count + "%";
                }
            }, 50);
        });
    };

    const handleScroll = () => {
        if (
            window.scrollY >= 600 &&
            window.scrollY < 700 &&
            !evaluated
        ) {
            Evaluate();
        }

        const btn = document.querySelector(".scroll");

        if (btn) {
            btn.style.display =
                window.scrollY > 100 ? "block" : "none";
        }
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
}, []);
    
  return (
    <>
    <button   className="scroll">
        <a href="#Skills" ><i   className='bx bx-down-arrow-alt bx-fade-down' ></i></a>
    </button>

    <section   className="Skills" id="Skills">
        <h2   className="heading">Skills</h2>


            <div   className="upper-skills-box">
                <div   className="skills-main-left">


                        <div   className="progress-bar">
                            <div   className="skill-info">
                                <p><i   className='bx bxl-html5'></i></p>
                                <p   className="percentage"></p>
                            </div>
                            <div   className="bar">
                                <span   className="progress" data-count="90"></span>
                            </div>

                        </div>

                        <div   className="progress-bar">
                            <div   className="skill-info">
                                <p><i   className='bx bxl-javascript' ></i></p>
                                <p   className="percentage"></p>
                            </div>
                            <div   className="bar">
                                <span   className="progress" data-count="40"></span>
                            </div>
                        </div>
                </div>

                <div   className="skills-main-right">


                        <div   className="progress-bar">
                            <div   className="skill-info">
                                <p><i   className='bx bxl-css3'></i></p>
                                <p   className="percentage"></p>
                            </div>
                            <div   className="bar">
                                <span   className="progress" data-count="80"></span>
                            </div>
                        </div>

                        <div   className="progress-bar">
                            <div   className="skill-info">
                                <p><i   className='bx bxl-bootstrap' ></i></p>
                                <p   className="percentage"></p>
                            </div>
                            <div   className="bar">
                                <span   className="progress" data-count="35"></span>
                            </div>
                        </div>
                </div>

            </div>
            
            <div   className="lower-skills-box">
                <div   className="professional-left">

                    <div   className="lower-box">
                        <div   className="circle" data-percent="79"></div>
                        <div   className="text">
                            <big   className="numbers" id="one"></big>
                            <small>Team work</small>
                            <p>Collaborative team player, with experience in group projects and working in diverse teams.
                            </p>
                        </div>
                    </div>

                    <div   className="lower-box">                        
                        <div   className="circle" data-percent="88"></div>

                         <div   className="text">
                            <big   className="numbers" id="two"></big>
                            <small>Emotional Intelligence</small> 
                            <p>Strong at managing emotions, understanding others' feelings, and fostering positive relationships for a collaborative work environment</p>
                       
                         </div>
                    </div>

                </div>
                <div   className="professional-right">


                    <div   className="lower-box">
                        <div   className="circle" data-percent="70"></div>

                         <div   className="text">
                            <big   className="numbers" id="three"></big>
                            <small>Problem-Solving</small> 
                            <p>Strong analytical thinking and problem-solving abilities to troubleshoot and resolve issues.</p>
                       
                         </div>
                    </div>

                    <div   className="lower-box">                        
                        <div   className="circle"  data-percent="65"></div>

                         <div   className="text">
                            <big   className="numbers" id="four"></big>
                            <small>Attention to Detail</small> 
                            <p>I ensure precision in every aspect of my work, from clean code to pixel-perfect designs. By thoroughly testing and reviewing, I deliver high-quality, error-free web applications that provide a seamless user experience.</p>
                       
                         </div>
                    </div>

                </div>
            </div>
    </section>
    
    
    </>
  )
}
