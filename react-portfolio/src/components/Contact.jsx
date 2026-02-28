import React, { useEffect, useRef, useState } from "react";
import "./Contact.css";

function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const contactInfo = [
    {
      label: "Email",
      value: "jbjabezfelix@gmail.com",
      href: "mailto:jbjabezfelix@gmail.com",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M22 6L12 13L2 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      label: "Phone",
      value: "+91-8148048825",
      href: "tel:+918148048825",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M22 16.92V19.92C22 20.49 21.54 20.97 20.97 21C9.38 21.47 2.48 14.57 3 3C3.03 2.43 3.51 1.97 4.08 1.97H7.08C7.64 1.97 8.11 2.43 8.12 2.99C8.14 4.28 8.35 5.53 8.74 6.72C8.87 7.16 8.74 7.63 8.41 7.97L6.62 9.76C8.06 12.58 11.42 15.94 14.24 17.38L16.03 15.59C16.37 15.25 16.85 15.13 17.29 15.26C18.48 15.65 19.73 15.86 21.02 15.88C21.59 15.89 22.05 16.36 22.05 16.92H22Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ];

  const socialLinks = [
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6 9H2V21H6V9Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M9 19C4 20.5 4 16.5 2 16M16 22V18.13C16.0375 17.6532 15.9731 17.1738 15.811 16.7238C15.6489 16.2738 15.3929 15.8634 15.06 15.52C18.2 15.17 21.5 13.98 21.5 8.52C21.4997 7.12383 20.9627 5.7812 20 4.77C20.4559 3.54851 20.4236 2.19835 19.91 1C19.91 1 18.73 0.65 16 2.48C13.708 1.85882 11.292 1.85882 9 2.48C6.27 0.65 5.09 1 5.09 1C4.57638 2.19835 4.54414 3.54851 5 4.77C4.03013 5.7887 3.49252 7.14346 3.5 8.55C3.5 13.97 6.8 15.16 9.94 15.55C9.611 15.89 9.35726 16.2954 9.19531 16.7399C9.03335 17.1844 8.96681 17.6581 9 18.13V22"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      name: "Behance",
      href: "https://www.behance.net/jbjabezfelix",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M15 8H21M9 14C9 15.6569 7.65685 17 6 17H2V7H6C7.65685 7 9 8.34315 9 10C9 11.6569 7.65685 13 6 13M9 10H2M6 13H10C11.6569 13 13 14.3431 13 16C13 17.6569 11.6569 19 10 19H2V13"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M19 11C20.6569 11 22 12.3431 22 14V15C22 16.6569 20.6569 18 19 18C17.3431 18 16 16.6569 16 15V14C16 12.3431 17.3431 11 19 11Z"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      ),
    },
  ];

  return (
    <section className="contact section" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact-content">
          <div className={`contact-text ${isVisible ? "fade-in-up" : ""}`}>
            <span className="section-label">Get In Touch</span>
            <h2 className="section-title">Let's Work Together</h2>
            <p className="contact-description">
              I'm always open to discussing new projects, creative ideas, or
              opportunities. Feel free to reach out!
            </p>
          </div>

          <div className={`contact-info ${isVisible ? "fade-in-up" : ""}`}>
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.href}
                className="contact-item"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div className="contact-icon">{info.icon}</div>
                <div className="contact-details">
                  <span className="contact-label">{info.label}</span>
                  <span className="contact-value">{info.value}</span>
                </div>
              </a>
            ))}
          </div>

          <div className={`social-links ${isVisible ? "fade-in-up" : ""}`}>
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                aria-label={social.name}
                style={{ animationDelay: `${0.1 * (index + 3)}s` }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
