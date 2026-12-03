import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./ServicePages.css";

const categories = [
  { title: "Space Planning", description: "Organise rooms, circulation, furniture zones and functional relationships to make the best use of available space." },
  { title: "Furniture Selection", description: "Select furniture forms, finishes, materials and styles that complement the design concept and practical needs of the space." },
  { title: "Customised Furniture Creating", description: "Develop customised furniture concepts and design details to suit the dimensions, function and character of a specific interior." }
];

export default function InteriorDesign() {
  return (
    <main className="v360-service-page">
      <section className="v360-service-hero">
        <div className="container v360-service-hero-inner">
          <span className="v360-service-kicker">INTERIOR SPACES · DESIGN DEVELOPMENT</span>
          <h1>Interior <span>Design</span></h1>
          <p>Shape interiors around the way people live, work and connect. We develop practical and visually balanced interior concepts that bring together spatial planning, furniture and customised design elements.</p>
        </div>
      </section>

      <section className="v360-service-body">
        <div className="container">
          <div className="v360-service-section-head">
            <div>
              <span className="v360-service-kicker">OUR CAPABILITIES</span>
              <h2>Interior design services</h2>
            </div>
            <p>Our interior design process balances function, comfort and visual character to create spaces that feel considered and cohesive.</p>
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
