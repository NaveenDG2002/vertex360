import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./ServicePages.css";

const categories = [
  { title: "3D Images", description: "High-quality interior and exterior images that present architectural form, materials, lighting and landscape in a realistic visual setting." },
  { title: "Walk Through", description: "Animated walkthrough experiences that guide viewers through a proposed building or interior and help them understand spatial flow." }
];

const software = [
  { name: "D5 Render", mark: "D5", description: "Real-time rendering for architectural scenes, materials, lighting and visual presentation." },
  { name: "Lumion", mark: "L", description: "Architectural visualisation, environment creation and animated presentation." },
  { name: "SketchUp", mark: "SU", description: "3D modelling and design development for architectural scenes." }
];

export default function Rendering() {
  return (
    <main className="v360-service-page">
      <section className="v360-service-hero">
        <div className="container v360-service-hero-inner">
          <span className="v360-service-kicker">ARCHITECTURAL VISUALISATION · 3D</span>
          <h1>Renderings</h1>
          <p>Help people experience a design before it is built. Vertex 360 develops architectural still images and walkthrough visuals that communicate space, atmosphere, materials and lighting.</p>
        </div>
      </section>

      <section className="v360-service-body">
        <div className="container">
          <div className="v360-service-section-head">
            <div>
              <span className="v360-service-kicker">OUR CAPABILITIES</span>
              <h2>Rendering services</h2>
            </div>
            <p>Choose the visual format that best communicates your project, from a carefully composed still image to a guided walkthrough.</p>
          </div>
          <div className="v360-service-grid">
            {categories.map((item, index) => (
              <article className="v360-service-card" key={item.title}>
                <span className="v360-service-card-number">0{index + 1} / SERVICE</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>

      <section className="v360-software-section">
        <span className="v360-service-kicker">TOOLS & SOFTWARE</span>
        <h2>Software used for this service</h2>
        <p>We use specialist tools to develop clear, consistent and presentation-ready work. These are the software tools associated with this service.</p>
        <div className="v360-software-grid">
          {software.map((item) => (
            <div className="v360-software-card" key={item.name}>
              <div className="v360-software-mark" aria-hidden="true">{item.mark}</div>
              <div><strong>{item.name}</strong><span>{item.description}</span></div>
            </div>
          ))}
        </div>
      </section>

          <div className="v360-service-contact">
            <div>
              <h2>Have a project in mind?</h2>
              <p>Share your requirements with Vertex 360 and let's discuss the right approach for your project.</p>
            </div>
            <Link to="/contact">START A PROJECT <ArrowUpRight size={15} /></Link>
          </div>
          <div style={{ marginTop: "28px" }}>
            <Link to="/" style={{ color: "#d9b75f", textDecoration: "none", fontSize: "12px", letterSpacing: "1px" }}>
              <ArrowLeft size={14} style={{ verticalAlign: "middle", marginRight: "8px" }} />
              BACK TO HOME
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
