import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import "./ServicePages.css";

export default function Models() {
  return (
    <main className="v360-service-page">
      <section className="v360-service-hero">
        <div className="container v360-service-hero-inner">
          <span className="v360-service-kicker">PHYSICAL MODEL MAKING · SCALE & DETAIL</span>
          <h1>Physical <span>Scale Models</span></h1>
          <p>Make architectural ideas tangible. We create physical scale models that communicate massing, design character, interior layouts and exterior detail through carefully selected materials and craftsmanship.</p>
        </div>
      </section>
      <section className="v360-service-body">
        <div className="container">
          <div className="v360-service-section-head">
            <div><span className="v360-service-kicker">OUR MODEL CATEGORIES</span><h2>Physical scaled models</h2></div>
            <p>Explore model-making approaches and levels of detail suited to different project types, presentation needs and architectural scales.</p>
          </div>

          <div className="v360-model-group">
            <h3>01 / Model-making methods</h3>
            <div className="v360-model-subgrid">
              <article className="v360-model-subcard">
                <h4>3D Printed Models</h4>
                <p>Precisely produced components and architectural forms created through 3D printing for consistent geometry and clear presentation.</p>
                <div className="v360-model-tags"><span>Accurate geometry</span><span>Fine components</span></div>
              </article>
              <article className="v360-model-subcard">
                <h4>Handmade Realistic Models</h4>
                <p>Handcrafted models prepared with careful attention to form, finish and presentation character.</p>
                <div className="v360-model-tags"><span>Monochrome</span><span>Realistic</span></div>
              </article>
            </div>
          </div>

          <div className="v360-model-group">
            <h3>02 / Architectural model types</h3>
            <div className="v360-model-subgrid">
              <article className="v360-model-subcard">
                <h4>Detailed Interior Models</h4>
                <p>Interior models that reveal room layouts, circulation, furniture arrangements and selected interior details.</p>
                <div className="v360-model-tags"><span>1:25</span><span>1:10</span><span>1:50</span></div>
              </article>
              <article className="v360-model-subcard">
                <h4>Detailed Exterior Models</h4>
                <p>Exterior models that communicate building massing, façade composition, site relationships and landscape context.</p>
                <div className="v360-model-tags"><span>1:100</span><span>Above 1:100</span></div>
              </article>
            </div>
          </div>

          <div className="v360-service-contact">
            <div><h2>Need a physical model?</h2><p>Tell us about the project, preferred scale and presentation requirements.</p></div>
            <Link to="/contact">START A PROJECT <ArrowUpRight size={15} /></Link>
          </div>
          <div style={{ marginTop: "28px" }}>
            <Link to="/" style={{ color: "#d9b75f", textDecoration: "none", fontSize: "12px", letterSpacing: "1px" }}>
              <ArrowLeft size={14} style={{ verticalAlign: "middle", marginRight: "8px" }} /> BACK TO HOME
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
