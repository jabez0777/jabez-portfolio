import React, { useEffect, useRef, useState } from "react";
import "./Skills.css";

function Skills() {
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

  const skillCategories = [
    {
      title: "Frontend",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M16 18L22 12L16 6M8 6L2 12L8 18"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      skills: [
        "React",
        "Redux",
        "HTML5 & CSS3",
        "Bootstrap",
        "JavaScript (ES6+)",
      ],
    },
    {
      title: "Backend",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2L2 7L12 12L22 7L12 2Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 17L12 22L22 17"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M2 12L12 17L22 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
      skills: ["Python", "Django", "REST APIs", "Authentication"],
    },
    {
      title: "Databases",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path d="M3 9H21M9 21V9" stroke="currentColor" strokeWidth="2" />
        </svg>
      ),
      skills: ["MySQL", "PostgreSQL", "Database Design"],
    },
    {
      title: "UI/UX Design",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect
            x="3"
            y="3"
            width="7"
            height="7"
            rx="1"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="14"
            y="3"
            width="7"
            height="7"
            rx="1"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="14"
            y="14"
            width="7"
            height="7"
            rx="1"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="3"
            y="14"
            width="7"
            height="7"
            rx="1"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      ),
      skills: [
        "Figma",
        "Wireframing",
        "Prototyping",
        "Usability Testing",
        "Design Systems",
      ],
    },
    {
      title: "Tools & Others",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12.22 2H11.78C10.85 2 10.11 2.74 10.11 3.67V4.56C9.56 4.78 9.05 5.06 8.58 5.39L7.85 4.66C7.24 4.05 6.25 4.05 5.64 4.66L5.29 5.01C4.68 5.62 4.68 6.61 5.29 7.22L6.02 7.95C5.69 8.42 5.41 8.93 5.19 9.48H4.3C3.37 9.48 2.63 10.22 2.63 11.15V11.59C2.63 12.52 3.37 13.26 4.3 13.26H5.19C5.41 13.81 5.69 14.32 6.02 14.79L5.29 15.52C4.68 16.13 4.68 17.12 5.29 17.73L5.64 18.08C6.25 18.69 7.24 18.69 7.85 18.08L8.58 17.35C9.05 17.68 9.56 17.96 10.11 18.18V19.07C10.11 20 10.85 20.74 11.78 20.74H12.22C13.15 20.74 13.89 20 13.89 19.07V18.18C14.44 17.96 14.95 17.68 15.42 17.35L16.15 18.08C16.76 18.69 17.75 18.69 18.36 18.08L18.71 17.73C19.32 17.12 19.32 16.13 18.71 15.52L17.98 14.79C18.31 14.32 18.59 13.81 18.81 13.26H19.7C20.63 13.26 21.37 12.52 21.37 11.59V11.15C21.37 10.22 20.63 9.48 19.7 9.48H18.81C18.59 8.93 18.31 8.42 17.98 7.95L18.71 7.22C19.32 6.61 19.32 5.62 18.71 5.01L18.36 4.66C17.75 4.05 16.76 4.05 16.15 4.66L15.42 5.39C14.95 5.06 14.44 4.78 13.89 4.56V3.67C13.89 2.74 13.15 2 12.22 2Z"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle
            cx="12"
            cy="11.37"
            r="3"
            stroke="currentColor"
            strokeWidth="2"
          />
        </svg>
      ),
      skills: ["Git", "GitHub", "VS Code"],
    },
  ];

  return (
    <section className="skills section" id="skills" ref={sectionRef}>
      <div className="container">
        <div className={`section-header ${isVisible ? "fade-in-up" : ""}`}>
          <span className="section-label">What I Know</span>
          <h2 className="section-title">Core Skills</h2>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`skill-category ${isVisible ? "fade-in-up" : ""}`}
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <div className="category-icon">{category.icon}</div>
              <h3 className="category-title">{category.title}</h3>
              <ul className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex}>{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
