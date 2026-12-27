
import "./App.css";

const skills = [
  "CPT Coding",
  "ICD-10-CM",
  "E&M Coding",
  "Anesthesia Coding",
  "Surgical Coding",
  "Pathology Coding",
  "Coding Auditing",
  "Quality Assurance",
  "Denial Management",
  "Revenue Cycle Management",
  "Clinical Documentation",
  "Team Leadership",
  "Process Improvement",
];

const specialties = [
  "ENT (Otolaryngology)",
  "Gastroenterology",
  "Anesthesia",
  "Pediatrics",
  "Pathology",
  "Allergy & Asthma",
  "Physiatry",
  "Urgent Care",
  "Psychiatry",
  "Family Medicine",
];

const awards = [
  {
    title: "Best Performance – Coding",
    year: "2023–2024",
  },
  {
    title: "Promising Future Leader Award",
    year: "2024–2025",
  },
  {
    title: "Best Team Award",
    year: "2024–2025",
  },
  {
    title: "Best in Coding – Special Recognition",
    year: "2025–2026",
  },
];

function App() {
  const navItems = [
    "Home",
    "About",
    "Experience",
    "Skills",
    "Projects",
    "Certification",
    "Connect",
  ];

  return (
    <div className="portfolio">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">
          HM<span>.</span>
        </a>

        <nav>
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>

        <a
          href="mailto:hemanthmaane0@gmail.com"
          className="nav-contact"
        >
          Contact Me
        </a>
      </header>

      {/* HOME */}
      <section id="home" className="hero section">
        <div className="hero-content">
          <p className="eyebrow">
            CPC CERTIFIED PROFESSIONAL
          </p>

          <h1>
            Hemanth <span>Maane</span>
          </h1>

          <h2>
            Medical Coding Professional
            <br />
            & Team Coach
          </h2>

          <p className="hero-description">
            Dedicated healthcare RCM professional with 6 years
            of experience in multi-specialty medical coding,
            quality assurance, auditing and team leadership.
          </p>

          <div className="hero-buttons">
            <a href="#about" className="primary-btn">
              Explore My Profile
            </a>

            <a
              href="https://www.linkedin.com/in/hemanth-maane-795a29246/"
              target="_blank"
              rel="noreferrer"
              className="secondary-btn"
            >
              LinkedIn Profile ↗
            </a>
          </div>

          <div className="hero-stats">
            <div>
              <strong>6+</strong>
              <span>Years Experience</span>
            </div>
            <div>
              <strong>10+</strong>
              <span>Team Members Mentored</span>
            </div>
            <div>
              <strong>10</strong>
              <span>Medical Specialties</span>
            </div>
          </div>
        </div>

        <div className="hero-card">
          <div className="medical-icon">✚</div>
          <p>Healthcare Revenue Cycle Management</p>
          <h3>Accuracy. Quality. Leadership.</h3>
          <span>CPC Certified Medical Coding Professional</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about-section">
        <div className="section-heading">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">
          <div>
            <h3>Professional Summary</h3>
            <p>
              I am a CPC-certified Medical Coding Professional
              and Team Coach with 6 years of experience in
              U.S. healthcare Revenue Cycle Management (RCM).
              I specialize in multi-specialty medical coding,
              quality assurance, auditing, team leadership
              and process improvement.
            </p>

            <p>
              My professional approach combines clinical
              understanding, analytical thinking and coding
              compliance to support documentation accuracy
              and revenue integrity.
            </p>

            <p>
              I enjoy solving complex coding challenges,
              mentoring professionals, improving processes
              and continuously learning about developments
              in healthcare and RCM.
            </p>
          </div>

          <div className="about-highlight">
            <span className="highlight-icon">✦</span>
            <h3>Professional Focus</h3>
            <p>
              Connecting clinical documentation accuracy
              with coding compliance and revenue integrity.
            </p>
            <div className="highlight-line"></div>
            <p className="small-label">
              Medical Coding · Auditing · RCM · Leadership
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section experience-section">
        <div className="section-heading">
          <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
          <h2>Experience & <span>Recognition</span></h2>
        </div>

        <div className="experience-card">
          <div className="experience-top">
            <div>
              <span className="experience-label">
                PROFESSIONAL EXPERIENCE
              </span>
              <h3>U.S. Healthcare Revenue Cycle Management</h3>
              <p>Medical Coding · Quality Assurance · Team Coaching</p>
            </div>
            <div className="experience-years">6+ Years</div>
          </div>

          <p>
            Experienced in multi-specialty medical coding,
            E&M services with add-on procedures, major and
            minor surgical coding, anesthesia coding and
            clinical, surgical and molecular pathology coding.
          </p>

          <h4>Leadership & Responsibilities</h4>

          <ul className="responsibility-list">
            <li>Leading and mentoring a team of 10+ professionals.</li>
            <li>Maintaining coding accuracy and productivity benchmarks.</li>
            <li>Conducting quality audits and providing feedback.</li>
            <li>Applying CPT, ICD-10-CM and payer-specific guidelines.</li>
            <li>Analyzing denials and rejections through root-cause analysis.</li>
            <li>Supporting corrective actions and appeal-related activities.</li>
            <li>Collaborating with clients and internal stakeholders.</li>
          </ul>
        </div>

        <h3 className="subheading">Professional Awards</h3>

        <div className="awards-grid">
          {awards.map((award) => (
            <div className="award-card" key={award.title}>
              <span className="award-icon">🏆</span>
              <h4>{award.title}</h4>
              <p>{award.year}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills-section">
        <div className="section-heading">
          <p className="eyebrow">WHAT I BRING</p>
          <h2>Professional <span>Skills</span></h2>
        </div>

        <p className="section-description">
          Technical knowledge and professional capabilities
          developed through healthcare RCM experience.
        </p>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-item" key={skill}>
              <span>✓</span>
              {skill}
            </div>
          ))}
        </div>

        <h3 className="subheading">Multi-Specialty Expertise</h3>

        <div className="specialties-grid">
          {specialties.map((specialty) => (
            <div className="specialty-item" key={specialty}>
              {specialty}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects-section">
        <div className="section-heading">
          <p className="eyebrow">AREAS OF EXPERTISE</p>
          <h2>Professional <span>Highlights</span></h2>
        </div>

        <p className="section-description">
          Key areas of professional practice and contribution
          across medical coding and healthcare RCM.
        </p>

        <div className="projects-grid">
          <div className="project-card">
            <span>01</span>
            <h3>Multi-Specialty Coding</h3>
            <p>
              Experience across ten medical specialties,
              including surgical, anesthesia and E&M coding.
            </p>
          </div>

          <div className="project-card">
            <span>02</span>
            <h3>Quality Auditing</h3>
            <p>
              Coding accuracy reviews, quality audits,
              documentation interpretation and feedback.
            </p>
          </div>

          <div className="project-card">
            <span>03</span>
            <h3>Denial Management</h3>
            <p>
              Root-cause analysis of denials and rejections,
              corrective actions and appeal-related support.
            </p>
          </div>

          <div className="project-card">
            <span>04</span>
            <h3>Team Development</h3>
            <p>
              Mentoring 10+ professionals through coaching,
              knowledge sharing and performance improvement.
            </p>
          </div>
        </div>
      </section>

      {/* CERTIFICATION */}
      <section id="certification" className="section certification-section">
        <div className="section-heading">
          <p className="eyebrow">PROFESSIONAL CREDENTIAL</p>
          <h2>Certification</h2>
        </div>

        <div className="certificate-card">
          <div className="certificate-symbol">✓</div>
          <div>
            <span className="experience-label">
              PROFESSIONAL CERTIFICATION
            </span>
            <h3>Certified Professional Coder (CPC)</h3>
            <p>
              CPC-certified Medical Coding Professional.
            </p>
          </div>
        </div>
      </section>

      {/* CONNECT */}
      <section id="connect" className="section connect-section">
        <div className="section-heading">
          <p className="eyebrow">LET'S CONNECT</p>
          <h2>Build Meaningful <span>Connections</span></h2>
        </div>

        <p className="connect-description">
          Always interested in connecting with healthcare
          professionals, RCM leaders, coding experts and
          industry peers to exchange knowledge and explore
          professional opportunities.
        </p>

        <div className="contact-grid">
          <a href="mailto:hemanthmaane0@gmail.com" className="contact-card">
            <span>✉</span>
            <h3>Email</h3>
            <p>hemanthmaane0@gmail.com</p>
          </a>

          <a
            href="https://www.linkedin.com/in/hemanth-maane-795a29246/"
            target="_blank"
            rel="noreferrer"
            className="contact-card"
          >
            <span>in</span>
            <h3>LinkedIn</h3>
            <p>Connect professionally ↗</p>
          </a>

          <div className="contact-card">
            <span>⌖</span>
            <h3>Location</h3>
            <p>Hebbal, Mysore, Karnataka</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          HM<span>.</span>
        </a>
        <p>
          © {new Date().getFullYear()} Hemanth Maane.
          All rights reserved.
        </p>
        <a
          href="https://www.linkedin.com/in/hemanth-maane-795a29246/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn ↗
        </a>
      </footer>

    </div>
  );
}

export default App;
