const assets = `${import.meta.env.BASE_URL}assets`;

const materials = [
  {
    number: "01.",
    title: "The Glass",
    text: "Hand-cut, textured, full of natural bubbles. The canvas for light.",
    image: `${assets}/40d24.png`,
  },
  {
    number: "02.",
    title: "The Copper",
    text: "Hand-wrapped foil and came. The warm skeleton of the piece.",
    image: `${assets}/f8468.png`,
  },
  {
    number: "03.",
    title: "The Solder",
    text: "Hand-soldered joints, finished with antique patina. The subtle details.",
    image: `${assets}/fb524.png`,
  },
  {
    number: "04.",
    title: "The Light",
    text: "Our fourth, invisible material. We don't just shape glass — we shape the light passing through it.",
    image: `${assets}/59b50.png`,
  },
];

const projects = [
  {
    image: `${assets}/6f05e.png`,
    title: "Amber Residence",
    category: "Architectural Window · 2024",
    description: "Custom arched panel with abstract geometric composition.",
  },
  {
    image: `${assets}/daf11.png`,
    title: "Rosetta Lumina",
    category: "Architectural Installation · 2024",
    description: "Circular rose window with radial copper framework.",
  },
  {
    image: `${assets}/371a7.png`,
    title: "Amber Screen",
    category: "Interior Panel · 2024",
    description: "Freestanding folding screen with textured fluted glass.",
  },
  {
    image: `${assets}/51782.png`,
    title: "Verdant Canopy",
    category: "Commercial Interior · 2024",
    description: "Ceiling stained glass installation for boutique restaurant.",
  },
  {
    image: `${assets}/d0ee2.png`,
    title: "Copper / Cream Study No. 04",
    category: "Art Object · 2024",
    description: "Large-scale abstract stained glass panel with dichroic accents.",
  },
];

const steps = [
  ["01.", "The Vision", "We listen to your space, study the light, and understand your story."],
  ["02.", "The Sketch", "Detailed drawings and visualizations. Approving every line and color."],
  ["03.", "The Craft", "Hand-cut glass, copper frames, weeks of meticulous work. No shortcuts."],
  [
    "04.",
    "The Light",
    "Installation day. Your space transforms — forever changed by color and shadow.",
  ],
];

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="Holodir home">
      <span className="logo-mark">
        <img src={`${assets}/833ee.svg`} alt="" />
        <img src={`${assets}/b87b4.svg`} alt="" />
      </span>
      <span>HOLODIR</span>
    </a>
  );
}

function Navigation({ footer = false }: { footer?: boolean }) {
  return (
    <nav className={footer ? "footer-nav" : "main-nav"} aria-label={footer ? "Footer" : "Primary"}>
      <a href="#about">About</a>
      <a href="#portfolio">Portfolio</a>
      <a href="#process">Process</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}

function SectionLabel({ children }: { children: string }) {
  return <p className="section-label">{children}</p>;
}

export default function App() {
  return (
    <main id="top">
      <section className="hero">
        <img className="hero-base" src={`${assets}/268b2.png`} alt="" />
        <img
          className="hero-image"
          src={`${assets}/69a72.png`}
          alt="A sunlit interior with handcrafted amber stained-glass panels"
        />
        <Logo />
        <Navigation />
        <a className="outline-button hero-contact" href="#contact">
          Start a project
        </a>
        <div className="hero-copy">
          <h1>Light, captured in glass</h1>
          <p>Handcrafted stained glass for contemporary interiors</p>
        </div>
        <a className="solid-button hero-explore" href="#portfolio">
          Explore works→
        </a>
      </section>

      <section className="about banded-section" id="about">
        <span className="vertical-band about-band" aria-hidden="true" />
        <SectionLabel>About Us</SectionLabel>
        <div className="about-copy">
          <h2>Craft meets light.</h2>
          <p>
            In our studio, time moves differently. We transform cold glass into warm, living art —
            each piece handcrafted by skilled artisans who honor tradition while embracing
            contemporary design. This is where light finds its form.
          </p>
        </div>
        <img
          className="about-image"
          src={`${assets}/02152.png`}
          alt="Artisans assembling large stained-glass panels in the Holodir studio"
        />
      </section>

      <section className="materials banded-section">
        <span className="vertical-band materials-band" aria-hidden="true" />
        <SectionLabel>Materials</SectionLabel>
        <header className="section-heading materials-heading">
          <h2>The Elements.</h2>
          <p>Four components that shape our craft.</p>
        </header>
        <div className="materials-grid">
          {materials.map((material, index) => (
            <article className={`material-card material-${index + 1}`} key={material.title}>
              <img src={material.image} alt="" />
              <div>
                <p className="number">{material.number}</p>
                <h3>{material.title}</h3>
                <p className="body-small">{material.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="portfolio banded-section" id="portfolio">
        <span className="vertical-band portfolio-band" aria-hidden="true" />
        <SectionLabel>Portfolio</SectionLabel>
        <h2>Selected Works.</h2>
        <div className="project-stack">
         {projects.map((project, index) => (
           <article
             className="project-card"
             key={project.image}
             tabIndex={0}
             aria-label={project.title}
           >
           <img src={project.image} alt={project.title} />
            <div className="project-description">
            <h3>{project.title}</h3>
            <p>{project.category}</p>
            <p>{project.description}</p>
          </div>
          </article>
          ))}
        </div>
        <img
          className="portfolio-image"
          src={`${assets}/4efc4.png`}
          alt="Holodir team collaborating around a table in the stained-glass studio"
        />
      </section>

      <section className="process banded-section" id="process">
        <span className="vertical-band process-band" aria-hidden="true" />
        <SectionLabel>Process</SectionLabel>
        <header className="section-heading process-heading">
          <h2>From sketch to light.</h2>
          <p>A transparent journey of creation.</p>
        </header>
        <img
          className="process-image"
          src={`${assets}/25165.png`}
          alt="The Holodir team reviewing designs in the studio"
        />
        <div className="process-steps">
          {steps.map(([number, title, description]) => (
            <article key={number}>
              <h3>
                <span>{number}</span> {title}
              </h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact banded-section" id="contact">
        <span className="vertical-band contact-band" aria-hidden="true" />
        <SectionLabel>Contact</SectionLabel>
        <div className="contact-content">
          <header className="section-heading">
            <h2>Start your project.</h2>
            <p>Let's create something together. Tell us about your space and vision.</p>
          </header>
          <form onSubmit={(event) => event.preventDefault()}>
            <input aria-label="Name" name="name" placeholder="Name" />
            <input aria-label="Email" name="email" type="email" placeholder="Email" />
            <textarea aria-label="Project details" name="details" placeholder="Project details" />
            <button className="solid-button" type="submit">
              Send inquiry
            </button>
          </form>
          <address>
            <span>Saint Petersburg, Russia</span>
            <a href="mailto:hello@holodir.com">hello@holodir.com</a>
            <a href="tel:+79991234567">+7 (999) 123–45–67</a>
          </address>
          </div>
          <p className="copyright">© 2026 HOLODIR. All rights reserved. Handcrafted with light.</p>
        <div className="contact-footer">
          <Logo />
          <Navigation footer />
        </div>
      </section>
    </main>
  );
}
