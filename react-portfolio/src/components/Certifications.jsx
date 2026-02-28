import React, { useEffect, useRef, useState } from "react";
import "./Certifications.css";

function Certifications() {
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

  const certifications = [
    {
      title: "UI/UX Design Certification",
      issuer: "GUVI",
    },
    {
      title: "Python Full Stack Developer",
      issuer: "FITA Academy",
    },
    {
      title: "Full Stack with React",
      issuer: "Infosys Springboard",
    },
    {
      title: "Front-End Development",
      issuer: "Coursera",
    },
  ];

  return (
    <section
      className="certifications section section-alt"
      id="certifications"
      ref={sectionRef}
    >
      <div className="container">
        <div className={`section-header ${isVisible ? "fade-in-up" : ""}`}>
          <span className="section-label">Credentials</span>
          <h2 className="section-title">Certifications</h2>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className={`cert-card ${isVisible ? "fade-in-up" : ""}`}
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <div className="cert-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Certifications;
