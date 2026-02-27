import { FaGithub, FaLinkedinIn } from "react-icons/fa"
import { HiOutlineEnvelope } from "react-icons/hi2"
import { HiOutlineMapPin } from "react-icons/hi2"
import { SiLeetcode } from "react-icons/si"

function Contact() {
  return (
    <section id="contact" data-aos="fade-up">
      <div className="container">
        <div className="contact-header">
          <h2>
            Get In <span>Touch</span>
          </h2>
          <p>
            Have a project or research in mind or want to discuss a potential opportunity?
            Feel free to reach out.
          </p>
        </div>

        <div className="contact-layout">
          <article className="contact-card contact-form-card">
            <h3>Send Me a Message</h3>

            <form className="contact-form">
              <div className="contact-form-row">
                <label>
                  Name *
                  <input type="text" placeholder="Your name" />
                </label>
                <label>
                  Email *
                  <input type="email" placeholder="your.email@example.com" />
                </label>
              </div>

              <label>
                Subject *
                <input type="text" placeholder="How can I help you?" />
              </label>

              <label>
                Message *
                <textarea rows="6" placeholder="Your message here..." />
              </label>

              <button type="submit">Send Message</button>
            </form>
          </article>

          <div className="contact-side">
            <article className="contact-card">
              <h3>Contact Information</h3>
              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <HiOutlineEnvelope />
                </span>
                <div>
                  <h4>Email</h4>
                  <a
                    href="mailto:ayush.majumder04@gmail.com"
                    className="email-link"
                  >
                    ayush.majumder04@gmail.com
                  </a>
                </div>
              </div>
              <div className="contact-info-item">
                <span className="contact-info-icon">
                  <HiOutlineMapPin />
                </span>
                <div>
                  <h4>Location</h4>
                  <p>Bhubaneshwar, India</p>
                </div>
              </div>
            </article>

            <article className="contact-card">
              <h3>Connect With Me</h3>
              <div className="contact-links">
                <a
                  href="https://github.com/dynoayush"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/ayush-riju-majumder/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <FaLinkedinIn />
                </a>

                <a
                  href="https://leetcode.com/u/dynoayush/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  title="LeetCode"
                >
                  <SiLeetcode />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
