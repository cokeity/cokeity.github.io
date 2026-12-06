import { useState } from 'react'
import {
  HashRouter,
  NavLink,
  Routes,
  Route,
  Link,
} from 'react-router-dom'

const experiences = [
  {
    category: 'ENGINEERING · APPLE · 2023 – PRESENT',
    title: 'Software Engineer, FPGA Prototyping & Emulation Team',
    description:
      'Serving as lead frontend engineer on an internal hardware-lab platform, building full-stack features across a React frontend and Django microservices that provide web-based and CLI interfaces for managing prototyping resources—supporting ~80 administrators and thousands of FPGA and emulation users.',
    tags: ['React', 'Django', 'Python', 'JavaScript', 'REST APIs'],
  },
  {
    category: 'ENGINEERING · APPLE · 2020 – 2023',
    title: 'Platform Engineer, FPGA Prototyping & Emulation Team',
    description:
      'Developed SystemVerilog and C++ bus monitors and transactors used by multiple SoC verification teams to analyze interface activity and debug designs on emulators, and profiled runtime performance and resource consumption to guide compilation tradeoffs and annual budget planning.',
    tags: ['SystemVerilog', 'C++', 'Python', 'Tcl', 'Emulation'],
  },
  {
    category: 'ENGINEERING · APPLE · 2019',
    title: 'Platform Engineering Intern, FPGA Prototyping & Emulation Team',
    description:
      'Designed and implemented an automation flow to validate time-domain multiplexing between FPGAs against real design hardware and specifications during initial system bring-up, and developed Python scripts to generate SystemVerilog, design files, and automation files for FPGA prototyping and bitstream generation.',
    tags: ['Python', 'SystemVerilog', 'FPGA', 'Automation'],
  },
  {
    category: 'ENGINEERING · META · 2018',
    title: 'Software Engineering Intern, Evergreen Team',
    description:
      'Prototyped an optimization program for placing server racks in data centers to maximize resource utilization while balancing power, cooling, and network bandwidth constraints, and used SQL and Python to build and maintain data center resource management tooling.',
    tags: ['Python', 'SQL', 'Optimization', 'Infrastructure'],
  },
  {
    category: 'ENGINEERING · META · 2017',
    title: 'Facebook University Intern, iOS',
    description:
      'Collaborated in a three-person team to build a multilingual news application for iOS and explored experimental computer vision functionality to generate facts and facilitate news sharing.',
    tags: ['Swift', 'iOS', 'Computer Vision'],
    link: {
      label: 'See Program Information',
      url: 'https://www.metacareers.com/blog/facebook-university-interns-give-us-a-behind-the-scenes-look-at-their-work/',
    },
    note: 'Note: Meta confirmed in April 2025 that the program accepted its final class and is no longer open to new applicants.',
  },
]

const projects = [
  {
    category: 'CAPSTONE · CMU ECE · JAN – MAY 2020',
    title: 'Resisthor',
    description:
      'Developed an automated system to identify, retrieve, and sort reusable resistors from breadboards to address component waste in university circuit laboratories. Designed and simulated a Z-axis rack-and-pinion mechanism and rotating robotic gripper; evaluated six stepper motors for movement, positioning accuracy, and timing to inform mechanical design.',
    tags: ['Robotics', 'Mechanical Design', 'Stepper Motors', 'ECE Capstone'],
    link: {
      label: 'Watch Demo Video',
      url: 'https://course.ece.cmu.edu/~ece500/projects/s20-teamb7/2020/05/04/demo-video/',
    },
  },
  {
    category: 'RESEARCH · CMU HCI · 2017 – 2018',
    title: 'Alex',
    description:
      'Intern at Carnegie Mellon University’s Human-Computer Interaction Institute contributing to the Alex Project, which investigated how cultural and linguistic congruence in virtual peer interactions affects student learning outcomes. Led two other students in developing a Python application to record participants’ pre- and post-interaction responses for research data collection.',
    tags: ['HCI', 'Python', 'Language & Learning', 'Research'],
    link: {
      label: 'Learn More',
      url: 'https://www.justinecassell.com/articulab/projects/alex/',
    },
  },
  {
    category: 'RESEARCH · NATIONAL YANG MING UNIVERSITY · 2014 – 2016',
    title: 'Sleep, Internet use, and depressive symptoms among college students',
    description:
      'Independent researcher investigating the association between depressive symptoms and the ratio of time spent sleeping and using the Internet among college students using multivariate regression in STATA. Received a Student Award Honorable Mention at the 143rd APHA School Health and Services.',
    tags: ['STATA', 'Multivariate Regression', 'Public Health'],
    note: 'Note: Per the American Public Health Association’s Past Meetings page, only programs and abstracts from 2020 onward are available online.',
  },
  {
    category: 'EXPLORATION · TARTANHACKS · 2017',
    title: 'XYZ',
    description:
      'Developed an Android application using Unity and the Vuforia API for an augmented-reality drawing experience, connecting a physical stylus and triangulating its position to render drawings in an augmented 3D environment. Awarded Most Likely to Make Tangible & Lasting Change at TartanHacks.',
    tags: ['Unity', 'Vuforia', 'Android', 'Augmented Reality'],
    link: {
      label: 'View on Devpost',
      url: 'https://devpost.com/software/xyz-ar',
    },
  },
  {
    category: 'EXPLORATION · HACKCMU · 2016',
    title: 'SpotLight',
    description:
      'Built a motion-sensing directional light with Android Studio, Arduino, and infrared motion sensors so users can move around without turning on bright room lights, writing the Java code connecting the Android app to the Arduino device over Bluetooth. Received the User Impact Award Presented by Google at HackCMU.',
    tags: ['Android', 'Java', 'Arduino', 'Bluetooth'],
    link: {
      label: 'View on Devpost',
      url: 'https://devpost.com/software/spotlight-mlc9xv',
    },
  },
  {
    category: 'EXPLORATION · HACK112 · 2016',
    title: 'Random Tkinter',
    description:
      'A fun project with a friend to come up with as many different short interactive modes as possible. Built with Python and Tkinter for Carnegie Mellon’s 15-112 Intro to CS hackathon (Hack112), the series of interactive screens ranged from simple flashing images to minigames. A fun time!',
    tags: ['Python', 'Tkinter'],
    link: {
      label: 'View on Devpost',
      url: 'https://devpost.com/software/random-tkinter',
    },
  },
]

const personalProjects = [
  {
    category: 'CERAMICS · 2025',
    title: 'Random Tkinter',
    description:
      'A fun project with a friend to come up with as many different short interactive modes as possible. Built with Python and Tkinter for Carnegie Mellon’s 15-112 Intro to CS hackathon (Hack112), the series of interactive screens ranged from simple flashing images to minigames. A fun time!',
    tags: ['Art'],
    link: {
      label: 'View on Devpost',
      url: 'https://devpost.com/software/random-tkinter',
    },
  },
]

function Header() {
  const links = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Experience', to: '/experience' },
    { label: 'Personal Projects', to: '/personal-projects' },
    { label: 'CV & Contact', to: '/cv' },
  ]

  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <Link className="wordmark" to="/" onClick={() => setMenuOpen(false)}>
        CLAIRE CHEN
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
      >
        {menuOpen ? 'CLOSE' : 'MENU'}
      </button>

      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

function Home() {
  return (
    <main className="page-container home-page">
      <section className="home-intro">
        <h1>Systems, people, and society.</h1>

        <p className="home-description">
          I'm Claire, a software engineer interested in the relationship
          between computational systems, human behavior, and society.
          I'm particularly curious about how technology influences what
          we notice, choose, and understand.
        </p>

        <div className="home-actions">
          <Link className="primary-button" to="/projects">
            Explore my work <span>→</span>
          </Link>
          <Link className="secondary-link" to="/experience">
            See my experiences →
          </Link>
          <Link className="secondary-link" to="/personal-projects">
            More about me →
          </Link>
        </div>
      </section>
    </main>
  )
}

function About() {
  return (
    <main className="page-container">
      <div className="about-layout">
        <aside className="about-sidebar">
          <div className="profile-placeholder">
            <span>PHOTO</span>
          </div>
          <div className="sidebar-detail">
            <span className="eyebrow">BACKGROUND</span>
            <p>M.S. & B.S. ECE, Carnegie Mellon</p>
            <p>Minor in HCI</p>
            <p>Software Engineer, Apple</p>
          </div>
          <div className="sidebar-detail">
            <span className="eyebrow">INTERESTS</span>
            <p>Human-computer interaction</p>
            <p>Social computing</p>
            <p>Algorithmic systems</p>
          </div>
        </aside>

        <article className="prose">
          <h2>Engineering gave me a way to build technology. Research made me curious about what technology builds in us.</h2>

          <p>
            I completed my B.S. and M.S. in Electrical and Computer Engineering
            with a minor in Human-Computer Interaction through Carnegie Mellon
            University’s Integrated Bachelor’s/Master’s program, and went on to
            work on Apple’s FPGA Prototyping & Emulation team. Starting as a
            Platform Engineer building SystemVerilog and C++ bus monitors and
            profiling emulation performance, I now serve as a Software Engineer
            and lead frontend engineer building full-stack React and Django
            tools used by administrators and thousands of hardware engineers.
          </p>

          <p>
            Alongside engineering—including earlier internships on data center
            optimization and iOS at Meta and teaching Electronic Devices and
            Analog Circuits at CMU—I became interested in the relationship
            between technology and human behavior. At CMU’s Human-Computer
            Interaction Institute, I contributed to the Alex Project, studying
            how cultural and linguistic congruence in virtual peer interactions
            affects student learning outcomes, after earlier independent
            research at National Yang Ming University examining time-use
            patterns and depressive symptoms among college students.
          </p>

          <p>
            Those experiences helped me think about how an interactive agent’s
            language and behavior can shape a learning experience, as well as
            the broader assumptions embedded in computational systems and the
            people those systems are designed to serve.
          </p>

          <h3>What I'm interested in studying</h3>

          <p>
            I'm interested in understanding how computational systems
            participate in social life: how they influence attention,
            behavior, identity, agency, and the ways people relate to one
            another.
          </p>

          <p>
            I want to bring together technical understanding and a
            human-centered perspective to study these questions more deeply.
          </p>

          <div className="interest-list">
            <span>Social algorithms</span>
            <span>Human agency</span>
            <span>Human-computer interaction</span>
            <span>Language and learning</span>
            <span>Technology and society</span>
          </div>
        </article>
      </div>
    </main>
  )
}

function WorkSection({ items }) {
  return (
    <div className="project-list">
      {items.map((item) => (
        <article className="project-card" key={item.title}>
          <div className="project-topline">
            <span>{item.category}</span>
          </div>

          <h2>{item.title}</h2>
          <p className="project-description">{item.description}</p>

          <div className="tags">
            {item.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          {item.link && (
            <a
              className="text-link project-link"
              href={item.link.url}
              target="_blank"
              rel="noreferrer"
            >
              {item.link.label} ↗
            </a>
          )}

          {item.note && <p className="project-note">{item.note}</p>}
        </article>
      ))}
    </div>
  )
}

function Projects() {
  return (
    <main className="page-container">
      <WorkSection items={projects} />
    </main>
  )
}

function Experience() {
  return (
    <main className="page-container">
      <WorkSection items={experiences} />
    </main>
  )
}

function PersonalProjects() {
  return (
    <main className="page-container">
          <WorkSection items={personalProjects} />
    </main>
  )
}

function CV() {
  return (
    <main className="page-container">
      <section className="cv-section">
        <div className="cv-section-heading">
          <h2>Curriculum vitae</h2>
          <a className="primary-button" href="/cv.pdf" target="_blank" rel="noreferrer">
            View CV <span>↗</span>
          </a>
        </div>

        <p>
          My CV includes my education, professional experience, technical
          background, and research experience.
        </p>
      </section>

      <section className="cv-section">
        <h2>Elsewhere</h2>
        <div className="contact-list">
          <a href="mailto:cyclaire25@gmail.com">
            <span>Email</span>
            <span>cyclaire25@gmail.com ↗</span>
          </a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            <span>LinkedIn</span>
            <span>Professional profile ↗</span>
          </a>
          <a href="https://github.com/cokeity" target="_blank" rel="noreferrer">
            <span>GitHub</span>
            <span>cokeity ↗</span>
          </a>
        </div>
      </section>
    </main>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>© 2026 CLAIRE CHEN</span>
      <span>PERSONAL WEBSITE</span>
      <a href="#/">BACK TO HOME ↑</a>
    </footer>
  )
}

function App() {
  return (
    <HashRouter>
      <div className="app-shell">
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/personal-projects" element={<PersonalProjects />} />
          <Route path="/cv" element={<CV />} />
        </Routes>

        <Footer />
      </div>
    </HashRouter>
  )
}

export default App