import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CharacterStage from './Character';

gsap.registerPlugin(ScrollTrigger);

const eng = ['Aerospace Engineering', 'Rocket Propulsion', 'Rocket Nozzle Design', 'Mechanical Design', 'CAD Modelling', 'Structural Analysis', 'CFD', 'Engineering Research'];
const design = ['Brand Identity', 'Logo Design', 'Poster Design', 'Social Media Creatives', 'Marketing Designs', 'Visual Communication', 'Digital Artwork', 'Creative Campaigns'];

export default function App() {
  useEffect(() => {
    const c = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal').forEach((e) =>
        gsap.fromTo(e, { y: 35, opacity: 0 }, {
          y: 0, opacity: 1, duration: .8, ease: 'power3.out',
          scrollTrigger: { trigger: e, start: 'top 88%', once: true },
        }));
    });
    return () => c.revert();
  }, []);

  return (
    <main>
      <header>
        <a className="brand" href="#home">KH <i>/</i> PORTFOLIO</a>
        <nav>
          <a href="#about">ABOUT</a>
          <a href="#aerospace">AEROSPACE</a>
          <a href="#creative">CREATIVE</a>
          <a href="#experience">EXPERIENCE</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <a className="talk" href="mailto:KatreddiHarish@gmail.com">LET'S TALK ↗</a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <small>◉ PORTFOLIO / 2026—27</small>
          <h1>ENGINEERING<br /><em>THE FUTURE.</em><br />DESIGNING<br /><em>THE VISION.</em></h1>
          <p>I design for the skies and create for the world.</p>
          <a className="button" href="#aerospace">EXPLORE MY WORK <ArrowUpRight size={16} /></a>
        </div>
        <div className="scene">
          <label>01 / MEET HARISH — IN 3D</label>
          <CharacterStage />
          <span>IDLE • WAVE</span>
        </div>
        <aside>AEROSPACE ENGINEER × CREATIVE DESIGNER</aside>
      </section>

      <section id="about" className="section about">
        <small>01 / THE PERSON BEHIND THE WORK</small>
        <div className="two">
          <h2>BEYOND<br />ENGINEERING.<br /><em>BEYOND DESIGN.</em></h2>
          <div className="reveal">
            <div className="monogram">KH</div>
            <p className="lead">I’m Katreddi Harish — an Aerospace Engineering student and creative designer passionate about combining engineering principles with visual creativity.</p>
            <p>My interests span aerospace systems, rocket propulsion, mechanical design, CAD modelling, engineering analysis, graphic design and brand identity. I enjoy transforming complex ideas into practical engineering solutions and compelling visual experiences.</p>
          </div>
        </div>
      </section>

      <section id="aerospace" className="section">
        <small>02 / ENGINEERING &amp; RESEARCH</small>
        <div className="heading">
          <h2>ENGINEERING<br /><em>THE IMPOSSIBLE.</em></h2>
          <p>From propulsion concepts to mechanical systems, exploring how ideas become engineered reality.</p>
        </div>
        <article className="project reveal">
          <div className="blueprint"><span>FIG. 01 / VARIABLE AREA NOZZLE</span><div className="nozzle" /></div>
          <div className="project-copy">
            <small>FEATURED AEROSPACE PROJECT</small>
            <h3>DESIGN, ANALYSIS &amp; PROTOTYPE DEVELOPMENT OF A VARIABLE AREA ROCKET NOZZLE ACTUATION MECHANISM</h3>
            <p>Development of a servo-actuated variable-area rocket nozzle mechanism for reusable launch vehicle applications.</p>
            <div className="chips">CATIA V5　3DEXPERIENCE　ANSYS　MATLAB　ARDUINO IDE</div>
          </div>
        </article>
        <div className="skillgrid">{eng.map((x, i) => <span key={x}><b>0{i + 1}</b>{x}</span>)}</div>
      </section>

      <section id="creative" className="section creative">
        <small>03 / VISUAL COMMUNICATION</small>
        <div className="heading">
          <h2>CREATIVITY<br /><em>BEYOND LIMITS.</em></h2>
          <p>Visual systems, identities and ideas shaped with intention.</p>
        </div>
        <div className="artgrid">
          <div className="art a"><b>FORM<br />FOLLOWS<br />VISION.</b><label>VISUAL STUDY — 001</label></div>
          <div className="art b"><b>MAKE<br />IT<br />MATTER.</b><label>TYPOGRAPHIC STUDY — 002</label></div>
          <div className="art c"><b>IDEAS<br />IN MOTION</b><label>FORM &amp; LIGHT — 003</label></div>
        </div>
        <p className="note">Illustrative visual explorations — not client project claims.</p>
        <div className="chips">{design.join('　 /　 ')}</div>
      </section>

      <section id="experience" className="section">
        <small>04 / EXPERIENCE &amp; CONTRIBUTION</small>
        <div className="heading"><h2>EXPERIENCE THAT<br /><em>BUILDS PERSPECTIVE.</em></h2></div>
        <div className="timeline">
          {[['01', 'AEROSPACE / INTERNSHIP', 'MARS EXPLORATION PVT. LTD.', 'Rocket Designing Intern'],
            ['02', 'DESIGN / MARKETING', 'GOWAN BIOTECH', 'Design and Marketing Intern'],
            ['03', 'LEADERSHIP / CAMPUS', 'NSS — HINDUSTAN INSTITUTE OF TECHNOLOGY AND SCIENCE', 'Designing Team Head']]
            .map((a) => (
              <article key={a[0]}><b>{a[0]}</b><div><small>{a[1]}</small><h3>{a[2]}</h3><p>{a[3]}</p></div></article>
            ))}
        </div>
      </section>

      <section className="section toolbox">
        <small>05 / TOOLS &amp; CAPABILITIES</small>
        <div className="two">
          <h2>BUILT ON<br /><em>CURIOSITY.</em></h2>
          <div>
            <small>ENGINEERING</small>
            <p className="chips">CATIA V5　3DEXPERIENCE　ANSYS MECHANICAL　ANSYS FLUENT　MATLAB　AUTOCAD　FUSION 360</p>
            <small>CREATIVE</small>
            <p className="chips">ADOBE ILLUSTRATOR　CORELDRAW　CANVA</p>
            <small>ADDITIONAL</small>
            <p className="chips">ARDUINO IDE　ENGINEERING ANALYSIS　TECHNICAL VISUALISATION</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <small>06 / START A CONVERSATION</small>
        <div className="contact-copy">
          <small>HAVE AN IDEA?</small>
          <h2>LET’S<br /><em>BUILD IT.</em></h2>
          <p>Whether it’s an engineering challenge, a creative collaboration or an interesting opportunity, let’s connect and create something meaningful.</p>
          <a href="mailto:KatreddiHarish@gmail.com">KATREDDIHARISH@GMAIL.COM ↗</a>
        </div>
        <div className="planet" />
        <footer>
          <b>KH / PORTFOLIO</b>
          <span>ENGINEERING THE FUTURE. DESIGNING THE VISION.</span>
          <a href="#home">BACK TO TOP ↑</a>
          <small>© 2026 KATREDDI HARISH</small>
        </footer>
      </section>
    </main>
  );
}
