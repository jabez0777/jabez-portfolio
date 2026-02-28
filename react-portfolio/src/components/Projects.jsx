import React, { useEffect, useRef, useState } from "react";
import "./Projects.css";

function Projects() {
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

  const projects = [
    {
      title: " Train Booking Web Application",
      description:
        "A comprehensive booking platform with role-based authentication, secure REST APIs, and optimized database performance. Features include booking workflow automation, real-time tracking, and an intuitive admin dashboard.",
      tags: ["Python", "Django", "PostgreSQL", "React.js"],
      highlights: [
        "Developed a railway reservation system with real-time seat availability and ticket booking functionality",
        "Built secure authentication and role-based access control for Admin and Users",
        "Designed RESTful APIs for booking,cancellation,and user management",
        "Improved backend performance by 20% through optimized database queries",
      ],
      gradient: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    },
    {
      title: "Multi-Category Media Platform",
      description:
        "An intelligent recommendation engine that suggests movies based on user preferences and viewing history. Built with clean UI principles and machine learning algorithms for personalized content discovery.",
      tags: ["Python", "Django", "PostgreSQL", "React.js"],
      highlights: [
        "Built a platform supporting Movies,Music,and Sports content managemen",
        "Designed normalized PostgreSQL schemas handling 5000+media records",
        "Implemented Redux-based state management for dynamic content updates",
      ],
      gradient: "linear-gradient(135deg, #ec4899, #f59e0b)",
    },
  ];

  return (
    <section
      className="projects section section-alt"
      id="projects"
      ref={sectionRef}
    >
      <div className="container">
        <div className={`section-header ${isVisible ? "fade-in-up" : ""}`}>
          <span className="section-label">Featured Work</span>
          <h2 className="section-title">Development Projects</h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              key={index}
              className={`project-card ${isVisible ? "fade-in-up" : ""}`}
              style={{ animationDelay: `${0.2 * index}s` }}
            >
              <div className="project-image">
                <div
                  className="project-placeholder"
                  style={{ background: project.gradient }}
                >
                  <svg width="60" height="60" viewBox="0 0 60 60" fill="none">
                    <rect
                      width="60"
                      height="60"
                      rx="12"
                      fill="rgba(255, 255, 255, 0.1)"
                    />
                    <path
                      d="M20 25L30 35L40 25"
                      stroke="white"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="project-content">
                <div className="project-tags">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <ul className="project-highlights">
                  {project.highlights.map((highlight, hIndex) => (
                    <li key={hIndex}>{highlight}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
