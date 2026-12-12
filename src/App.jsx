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
  {
    category: 'TEACHING · CARNEGIE MELLON UNIVERSITY · 2018–2019',
    title: 'Teaching Assistant, 18-220 Electronic Devices & Analog Circuits',
    description:
      'Supported students in learning electronic and analog circuit concepts by supervising laboratory sessions, holding office hours, and grading assignments and exams. Helped students work through circuit analysis, frequency-domain behavior, filters, operational amplifiers, and transistors.',
    tags: ['Teaching', 'Analog Circuits', 'Circuit Analysis'],
  },
  {
    category: 'LEADERSHIP · CARNEGIE MELLON UNIVERSITY · 2017-2020',
    title: 'Production Director, WRCT 88.3FM',
    description:
      'Lead production of public affairs programming and train new producers at Carnegie Mellon University\'s student-run, non-commercial radio station, which broadcasts music, public affairs, and student-produced shows.',
    tags: [],
    link: {
      label: 'Get to know WRCT',
      url: 'https://wrct.org',
    },
  },
]

const projects = [
  {
    category: 'ROBOTICS · CMU ECE · JAN – MAY 2020',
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
    category: 'COMPUTER ARCHITECTURE · CMU ECE · JAN – MAY 2019',
    title: '5 Stage Pipeline Processor',
    description:
      'Designed and implemented a processor from the ground up in SystemVerilog through a sequence of increasingly complex assignments, culminating in a modern 5-stage pipelined architecture. Built and integrated processor components across successive stages, developing an understanding of processor datapaths, control logic, and modular hardware design.',
    tags: ['RISC-V', 'System Verilog', 'Computer Architecture'],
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
    category: 'EXPLORATION · 2018',
    title: 'Bri{css}',
    description:
      'Developed a physical-digital learning toolkit designed to introduce children to web development through hands-on, kinesthetic interaction. Using computer vision, the prototype recognized physical building blocks representing HTML elements and translated their spatial arrangements into generated code and a live website in a desktop application. The project explored how tangible interaction could make abstract programming concepts more approachable and encourage experimentation through play.',
    tags: ['Computer Vision', 'Education'],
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
      'Developed as many different short interactive modes as possible, ranging from simple flashing images to minigames. Built with Python and Tkinter for Carnegie Mellon’s 15-112 Intro to CS hackathon (Hack112). Recieved Most Useless Hack at Hack112 and lots of laughs!',
    tags: ['Python', 'Tkinter'],
    link: {
      label: 'View on Devpost',
      url: 'https://devpost.com/software/random-tkinter',
    },
  },
]

const explorations = [
  {
    category: 'CERAMICS · 2022-2026',
    title: '',
    description:
      'What started as a hobby has become a big part of my life. I\'ve learned and experimented with different techniques and firing methods alongside potters in California and Oregon. I was selected as one of eight Emerging Artists for the 2026 Oregon Potters Association Annual Showcase, where I exhibited and sold my work.',
    image: "/images/opa.jpg",
    link: {
      label: 'Read behind the bowls',
      url: '/CatBowlStory.pdf',
    },
    note: 'One project I spent a lot of time on was designing and making food bowls for my three cats. For the OPA Showcase, I created a flyer to share the story behind my cats\' bowls.',
  },
  {
    category: 'IMPROV COMEDY · 2025',
    title: '',
    description:
      'Yes... and I am grateful for the opportunity at Kickstand Comedy to join the BIPOC class. I learned the fundamentals of improv, but also a lot about myself and the vulnerability it takes to put yourself out there.',
  },
  {
    category: 'POLE DANCING · 2025',
    title: '',
    description:
      'I knew pole dancing would be challenging my comfort zone, and I signed up anyway. I have two left feet, but it pushed me to build strength and become more confident in my body.',
  },
  {
    category: 'METALSMITHING · 2025',
    title: '',
    description:
      'Tried my hand at metalsmithing! Spent three hours each week cutting, filing, soldering, and polishing copper, brass, and silver. Turns out making jewelry reminded me a lot of circuits lab.',
  },
  {
    category: 'MOTORCYCLE · 2024',
    title: '',
    description:
      'Before leaving beautiful, sunny California for Portland, Oregon, one of my best friends and I decided we wanted to learn how to ride a motorcycle. It was an intense two-day course under the scorching sun, but we did it!',
    image: "/images/motorcycle.jpg",
  },
  {
    category: 'ART · 2023',
    title: '',
    description:
      'Growing up a STEM kid, I have always wanted to learn how to draw properly. I took a beginner art class and this was my first project in that class.',
    image: "/images/artClass.jpg",
  },
  {
    category: 'CROCHET · 2021',
    title: '',
    description:
      'In classic pandemic fashion, I attended Youtube University and learned how to crochet.',
    image: "/images/crochet.jpeg",
  },

]

function Header() {
  const links = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Experiences', to: '/experiences' },
    { label: 'Explorations', to: '/explorations' },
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
          <Link className="secondary-link" to="/experiences">
            See my experiences →
          </Link>
          <Link className="secondary-link" to="/explorations">
            Get to know me →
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
          <div className="cv-section-heading">
          <a className="primary-button" href="/cv.pdf" target="_blank" rel="noreferrer">
            View CV <span>↗</span>
          </a>
        </div>
        <br />
        <section className="cv-section">
        <div className="contact-list">
          <a href="mailto:cyclaire25@gmail.com">
            <span>Email</span>
            <span>cyclaire25@gmail.com ↗</span>
          </a>
          <a href="https://www.instagram.com/clayireceramics/" target="_blank" rel="noreferrer">
            <span>Ceramics Instagram</span>
            <span>@clayireceramics</span>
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

        </article>
      </div>
    </main>
  )
}

function WorkSection({ items }) {
  return (
    <div className="project-list">
      {items.map((item) => (
        <article
          className={`project-card ${item.image ? 'has-image' : ''}`}
          key={item.title}
        >
          <div className="project-content">
            <div className="project-topline">
              <span>{item.category}</span>
            </div>

            <h2>{item.title}</h2>
            <p className="project-description">{item.description}</p>

            {item.tags?.length > 0 && (
              <div className="tags">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            )}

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
          </div>

          {item.image && (
            <div className="project-image">
              <img src={item.image} alt={item.imageAlt || item.title} />
            </div>
          )}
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

function Experiences() {
  return (
    <main className="page-container">
      <WorkSection items={experiences} />
    </main>
  )
}

function Explorations() {
  return (
    <main className="page-container">
      <article className="prose">
        <p>
          Outside of work, I love learning and trying new things. Here is a glimpse. 
        </p>
      </article>
      <WorkSection items={explorations} />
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
          <Route path="/projects" element={<Projects />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/explorations" element={<Explorations />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </div>
    </HashRouter>
  )
}

export default App