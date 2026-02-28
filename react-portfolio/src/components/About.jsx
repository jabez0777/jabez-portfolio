import React, { useEffect, useRef, useState } from "react";
import "./About.css";

function About() {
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

  const stats = [
    { number: "Fresher", label: "Years Experience" },
    { number: "4+", label: "Projects Completed" },
    { number: "5+", label: "Technologies" },
  ];

  return (
    <section className="about section section-alt" id="about" ref={sectionRef}>
      <div className="container">
        <div className={`section-header ${isVisible ? "fade-in-up" : ""}`}>
          <span className="section-label">Who I Am</span>
          <h2 className="section-title">About Me</h2>
        </div>

        <div className={`about-content ${isVisible ? "fade-in-up" : ""}`}>
          <div className="about-text">
            <p className="about-description">
              Hybrid <strong>Full Stack Developer</strong> and{" "}
              <strong>UI/UX Designer</strong> with expertise in Python, Django,
              React, MongoDB, and user-centered design. Focused on building
              clean architecture, high-performance systems, and intuitive
              digital experiences.
            </p>
            <p className="about-description">
              I bridge the gap between design and development, ensuring that
              every line of code serves both functionality and user experience.
              My approach combines technical excellence with creative
              problem-solving to deliver products that users love.
            </p>
          </div>

          <div className="about-stats">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-card"
                style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
