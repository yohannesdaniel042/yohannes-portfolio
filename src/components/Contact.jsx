
function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <p className="section-subtitle">Get in touch</p>
        <h2>Let's Work Together</h2>

        <p className="contact-description">
          I'm always interested in connecting with fellow developers,
          learning new things, and exploring software engineering
          opportunities. Feel free to reach out!
        </p>

        <div className="contact-links">
          <a href="mailto:yohannesdaniel042@gmail.com">
            <span>Email</span>
            <strong>yohannesdaniel042@gmail.com ↗</strong>
          </a>

          <a
            href="https://github.com/yohannesdaniel042"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>GitHub</span>
            <strong>github.com/yohannesdaniel042 ↗</strong>
          </a>

          <a
            href="https://linkedin.com/in/yohannes-daniel-28b0973bb/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>LinkedIn</span>
            <strong>Connect with me ↗</strong>
          </a>
        </div>

        <a
          href="mailto:yohannesdaniel042@gmail.com"
          className="primary-button contact-button"
        >
          Send Me an Email
        </a>
      </div>
    </section>
  )
}

export default Contact
