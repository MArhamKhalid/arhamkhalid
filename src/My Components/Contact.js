import React from 'react'

export default function Contact() {
  return (
    <>
    <section className="contact" id="contact">
        <h2 className="heading">Contact</h2>
        <div className="sub-contact">
              <div className="end-details">
                  <h1>
                      Get in Touch
                  </h1>
                  {/* <!-- <br> --> */}
                  <div className="sub-end-details">

                      <a href="/" target="_blank"><i className='bx bxl-linkedin' ></i></a>
                      <a href="/" target="_blank"><i className='bx bxl-instagram-alt' ></i></a>
                      <a href="/" target="_blank"><i className='bx bxl-facebook' ></i></a>
                      <a href="/" target="_blank"><i className='bx bxl-github' ></i></a>

                      <br/>
                  </div>
                      <p > you can also send a Message on this <i className='bx bx-right-arrow-alt bx-flashing' ></i></p> 
                      {/* <!-- <i className='bx bx-right-arrow-alt bx-flashing' ></i> --> */}

                  

              </div>
            <div className="form-card1">
                <div className="form-card2">
                  <form className="form" id="form" method="POST">
                    <div id="result"></div>
                    <p className="form-heading"><b>Message <span>me</span></b></p>
                    <input type="hidden" name="access_key" value="d5384e05-c205-47c8-9ecb-d35600e3b8c5"/>
                    <div className="form-field">
                      <input name="name" placeholder="Name" className="input-field" type="text" required/>
                    </div>
                
                    <div className="form-field">
                      <input
                         name="email"
                        placeholder="Email"
                        className="input-field"
                        type="email"
                        required
                      />
                    </div>
                
                     <div className="form-field">
                      <input
                        name="Subject"
                        placeholder="Subject"
                        className="input-field"
                        type="text"
                        required
                      />
                    </div> 
                
                    <div className="form-field1">
                      <textarea
                        name="Message"
                        placeholder="Message"
                        cols="30"
                        rows="2"
                        className="input-field"
                        required
                      ></textarea>
                    </div>
                
                    <button className="sendMessage-btn">Send Message</button>
                  </form>
                </div>
            </div>
        </div>
          
    </section>
    </>
  )
}
