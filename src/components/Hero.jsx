import './Hero.css'
import profile from '../assets/me.jpg'
function Hero() {
    return (
        <section className="hero">
            <div className='hero-right'>
            <img 
            src={profile} alt="Tejith" className="hero-image" />
            </div>
            <div className='hero-right'>
             <h1 className="hero-text">
                Hello, I am Tejith <br />
                and this is my portfolio
            </h1>
            </div>
        </section>
    )
}

export default Hero
