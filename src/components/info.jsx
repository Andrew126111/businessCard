import '../components.css'
export default function Info(){
    return(
        <header className='me'>
            <img className="headshot" src="src/assets/andrew-headshot.jpeg" alt="Andrew's headshot image"></img>
            <div className="info">
                <h1 className="Name">Andrew Nguyen</h1>
                <h2 className="desc">Aspiring Software Engineer</h2>
                <p className='website'>andrewcoolwebsite.com</p>
            </div>
            <div className="ButtonContainer">
                <button className="btns" id="btn1"><img src="src/assets/Mail.png"></img>Email</button>
                <button className="btns" id="btn2"><img className="btn2img" src="src/assets/linkedin.png"></img>Linkedin</button>
            </div>
        </header>
    )
}