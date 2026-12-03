import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./ServicePages.css";

const categories = [
  { title: "Presentation Panels", description: "Well-structured presentation panels that bring plans, renders, key information and design intent together in one coherent layout." },
  { title: "Material Charges", description: "Material-focused presentation sheets that organise finishes, textures and product references for clear design discussions." },
  { title: "Colour Change", description: "Colour options and visual adjustments that help compare palettes and communicate the preferred design direction." },
  { title: "Mood Board", description: "Curated visual references, textures, colours and atmosphere that establish a consistent concept for a space or project." },
  { title: "Presentation Banners", description: "Large-format banners and display graphics prepared for project launches, exhibitions, client meetings and presentations." },
  { title: "2D Arts", description: "Supporting 2D artwork, diagrams, illustrations and graphic elements that make architectural information easier to communicate." }
];

const software = [
  { name: "Adobe Illustrator", mark: "Ai", logo: "https://cdn.simpleicons.org/adobeillustrator/FF9A00", description: "Vector graphics, layouts, diagrams and presentation artwork." },
  { name: "Adobe Photoshop", mark: "Ps", logo: "https://cdn.simpleicons.org/adobephotoshop/31A8FF", description: "Image editing, compositing, colour correction and visual refinement." }
];

export default function ArchitecturalPresentation() {
  return (
    <main className="v360-service-page">
      <section className="v360-service-hero">
        <div className="container v360-service-hero-inner">
          <span className="v360-service-kicker">DESIGN COMMUNICATION · PRESENTATION</span>
          <h1>Architectural <span>Presentation</span></h1>
          <p>Create a clear and compelling story around every design. We prepare presentation material that helps clients, consultants and project teams understand the concept, materials and design direction.</p>
        </div>
      </section>

      <section className="v360-service-body">
        <div className="container">
          <div className="v360-service-section-head">
            <div>
              <span className="v360-service-kicker">OUR CAPABILITIES</span>
              <h2>Presentation services</h2>
            </div>
            <p>From visual storytelling to technical presentation artwork, each element is designed to make the proposal easier to understand and review.</p>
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
              <div className="v360-software-mark" aria-hidden="true">{item.logo ? <img src={item.logo} alt="" /> : item.mark}</div>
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
