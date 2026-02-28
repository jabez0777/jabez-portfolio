import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

function Hero() {
  const orbsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;

      orbsRef.current.forEach((orb, index) => {
        if (orb) {
          const speed = 0.5 + index * 0.2;
          const yPos = -(scrollY * speed);
          orb.style.transform = `translateY(${yPos}px)`;
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleResumeDownload = (e) => {
    e.preventDefault();

    const link = document.createElement("a");
    link.href = "/resume.pdf";
    link.download = "Jabez_F_Resume.pdf";
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showNotification("Resume downloaded successfully!");
  };

  const showNotification = (message) => {
    const notification = document.createElement("div");
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      padding: 16px 24px;
      background: rgba(59, 130, 246, 0.95);
      color: white;
      border-radius: 12px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
      font-weight: 500;
      font-size: 14px;
      z-index: 10000;
      backdrop-filter: blur(8px);
      animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
      notification.style.animation = "slideOut 0.3s ease-out";
      setTimeout(() => notification.remove(), 300);
    }, 3000);
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-profile fade-in">
            <img
              src="/profile.png"
              alt="Jabez F - Full Stack Developer"
              className="profile-image"
            />
            <div className="profile-badges">
              <span className="badge">Frontend</span>
              <span className="badge">Backend</span>
            </div>
          </div>

          <div className="hero-label fade-in">
            <span className="label-dot"></span>
            <span>Full Stack Developer & UI/UX Designer</span>
          </div>

          <h1 className="hero-title fade-in">
            <span className="gradient-text">Jabez F</span>
          </h1>

          <p className="hero-tagline fade-in">
            I design and build <span className="highlight">secure</span>,
            <span className="highlight"> scalable</span>, and
            <span className="highlight"> user-centered</span> digital
            experiences
          </p>

          <div className="hero-buttons fade-in">
            <Link to="/projects" className="btn btn-primary">
              View Work
            </Link>
            <a
              href="#resume"
              className="btn btn-secondary"
              onClick={handleResumeDownload}
            >
              Download Resume
            </a>
          </div>

          <div className="hero-scroll">
            <span>Scroll to explore</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M8 3L8 13M8 13L12 9M8 13L4 9"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div className="hero-bg">
          <div className="grid-overlay"></div>
          <div
            className="gradient-orb orb-1"
            ref={(el) => (orbsRef.current[0] = el)}
          ></div>
          <div
            className="gradient-orb orb-2"
            ref={(el) => (orbsRef.current[1] = el)}
          ></div>
          <div
            className="gradient-orb orb-3"
            ref={(el) => (orbsRef.current[2] = el)}
          ></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
