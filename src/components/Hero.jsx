import profilePhoto from '../assets/profile.jpg'
function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">
        <p className="hero-greeting">Hello, I'm</p>

        <h1>Yohannes Daniel</h1>

        <h2>Computer Science Student & Aspiring Software Engineer</h2>

        <p className="hero-description">
          I build modern web applications and enjoy solving
          real-world problems through technology.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-button">
            View My Work
          </a>

          <a href="#contact" className="secondary-button">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-image">
       <img src={profilePhoto} alt="Yohannes Daniel" />
      </div>

    </section>
  )
}

export default Hero
