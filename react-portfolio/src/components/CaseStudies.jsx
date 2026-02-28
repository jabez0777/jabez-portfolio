import React, { useEffect, useRef, useState } from "react";
import "./CaseStudies.css";

function CaseStudies() {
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

  const caseStudies = [
    {
      title: "MOVSIC App",
      subtitle: "Entertainment Platform Design",
      description:
        "End-to-end design of a modern entertainment streaming platform. Conducted user research, created wireframes, developed a cohesive dark UI system, built interactive prototypes, and performed usability testing to validate design decisions.",
      process: [
        "User Research",
        "Wireframing",
        "Dark UI System",
        "Prototyping",
        "Usability Testing",
      ],
      gradient: "linear-gradient(135deg, #8b5cf6, #3b82f6)",
    },
    {
      title: "Personalized Productivity Tool",
      subtitle: "Task Management Dashboard",
      description:
        "Designed a productivity dashboard focused on user personalization. Developed user personas, mapped user journeys, created an intuitive dashboard UX, conducted usability testing, and established information architecture for optimal workflow.",
      process: [
        "Personas",
        "Journey Mapping",
        "Dashboard UX",
        "Usability Testing",
        "Info Architecture",
      ],
      gradient: "linear-gradient(135deg, #06b6d4, #10b981)",
    },
  ];

  return (
    <section
      className="case-studies section"
      id="case-studies"
      ref={sectionRef}
    >
      <div className="container">
        <div className={`section-header ${isVisible ? "fade-in-up" : ""}`}>
          <span className="section-label">Design Portfolio</span>
          <h2 className="section-title">UI/UX Case Studies</h2>
        </div>

        <div className="case-studies-grid">
          {caseStudies.map((study, index) => (
            <article
              key={index}
              className={`case-study-card ${isVisible ? "fade-in-up" : ""}`}
              style={{ animationDelay: `${0.2 * index}s` }}
            >
              <div className="case-study-header">
                <div
                  className="case-study-icon"
                  style={{ background: study.gradient }}
                >
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <rect
                      width="32"
                      height="32"
                      rx="8"
                      fill="rgba(255, 255, 255, 0.2)"
                    />
                    <path d="M16 8L20 14L16 20L12 14L16 8Z" fill="white" />
                  </svg>
                </div>
                <div className="case-study-meta">
                  <h3 className="case-study-title">{study.title}</h3>
                  <p className="case-study-subtitle">{study.subtitle}</p>
                </div>
              </div>
              <p className="case-study-description">{study.description}</p>
              <div className="case-study-process">
                {study.process.map((step, stepIndex) => (
                  <div key={stepIndex} className="process-step">
                    <div className="step-icon">{stepIndex + 1}</div>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CaseStudies;
