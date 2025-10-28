
function Secondsection(){
    return(
        <div className="second">
            <div className="s-parent">
                <div>
                 <img src="/images/15.png" style={{width:"600px"}}/>
                </div>
                <div className="s-form">
                   <h2>Get In Touch</h2>
                   <div className="input-form">
                   <input placeholder="First Name" className="first-name"/>
                   <input placeholder="Last Name"/>
                   </div>
                   <div className="input-form">
                   <input placeholder="Email Addres"/>
                   <input placeholder="Phone No"/>
                   </div>
                   <textarea placeholder="Masseg" className="masseg"/>
                   <button className="s-btn"><span>Send</span></button>
                </div>
                
            </div>
        </div>
    )
}

export default Secondsection