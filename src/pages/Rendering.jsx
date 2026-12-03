
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Camera,
  Play,
  Box,
  Layers,
  MonitorPlay,
} from "lucide-react";

import { Link } from "react-router-dom";
import "./Rendering.css";


/* ==========================================
   RENDERING SERVICES
========================================== */

const renderingServices = [
  {
    number: "01",
    title: "3D Images",
    subtitle: "ARCHITECTURAL VISUALISATION",
    description:
      "High-quality architectural renderings that transform 3D models into realistic visual experiences. We carefully develop lighting, materials, textures and surroundings to present architectural concepts with clarity and detail.",
    icon: Camera,
    features: [
      "Exterior Visualisations",
      "Interior Visualisations",
      "Realistic Lighting & Materials",
      "High-Resolution Images",
    ],
  },

  {
    number: "02",
    title: "Walk Through",
    subtitle: "IMMERSIVE VISUAL EXPERIENCES",
    description:
      "Explore architectural spaces through immersive walkthrough animations. Experience the design, understand spatial relationships and visualise the atmosphere of a project before construction begins.",
    icon: Play,
    features: [
      "Architectural Walkthroughs",
      "Interior Animations",
      "Exterior Animations",
      "Camera Movement & Transitions",
    ],
  },
];


/* ==========================================
   SOFTWARE
========================================== */

const software = [
  {
    name: "D5 Render",
    shortName: "D5",
    className: "render-d5",
    description:
      "Real-time rendering for architectural scenes, materials, lighting and visual presentation.",
    purpose: "REAL-TIME RENDERING",
  },

  {
    name: "Lumion",
    shortName: "L",
    className: "render-lumion",
    description:
      "Architectural visualisation, environment creation and animated presentation.",
    purpose: "ARCHITECTURAL VISUALISATION",
  },

  {
    name: "SketchUp",
    shortName: "SU",
    className: "render-sketchup",
    description:
      "3D modelling and design development for architectural scenes and visualisation.",
    purpose: "3D MODELLING",
  },
];


const reveal = {
  initial: {
    opacity: 0,
    y: 25,
  },

  whileInView: {
    opacity: 1,
    y: 0,
  },

  viewport: {
    once: true,
    amount: 0.15,
  },
};


export default function Rendering() {

  return (
    <main className="render-page">


      {/* ==================================
          HERO SECTION
      ================================== */}

      <section className="render-hero">

        <div className="render-container">

          <motion.div
            className="render-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="render-eyebrow">
              VERTEX 360 · ARCHITECTURAL VISUALISATION
            </span>

            <h1>
              Visualise the
              <br />
              <span>Unimagined.</span>
            </h1>

            <p>
              Bringing architectural concepts to life through
              detailed 3D imagery and immersive walkthrough
              experiences. Explore spaces, materials and
              atmosphere before they become reality.
            </p>

            <a
              href="#render-services"
              className="render-hero-link"
            >
              EXPLORE RENDERING SERVICES
              <ArrowRight size={16} />
            </a>

          </motion.div>


          <div className="render-hero-footer">
            <span>3D VISUALISATION</span>
            <span>REALISTIC IMAGERY</span>
            <span>ANIMATION & WALKTHROUGHS</span>
          </div>

        </div>

      </section>



      {/* ==================================
          RENDERING SERVICES
      ================================== */}

      <section
        className="render-services-section"
        id="render-services"
      >

        <div className="render-container">

          <motion.div
            className="render-section-heading"
            {...reveal}
          >

            <div>

              <span className="render-section-label">
                WHAT WE CREATE
              </span>

              <h2>
                Designs brought to life.
                <br />
                Details made visible.
              </h2>

            </div>

            <p>
              From still architectural imagery to immersive
              animated experiences, we create visual content
              that helps clients understand and experience
              architectural designs.
            </p>

          </motion.div>



          <div className="render-service-grid">

            {renderingServices.map((service, index) => {

              const Icon = service.icon;

              return (

                <motion.article
                  className="render-service-card"
                  key={service.number}
                  {...reveal}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.12,
                  }}
                >

                  <div className="render-card-top">

                    <span className="render-number">
                      {service.number}
                    </span>

                    <div className="render-service-icon">
                      <Icon size={26} strokeWidth={1.4} />
                    </div>

                  </div>


                  <span className="render-service-subtitle">
                    {service.subtitle}
                  </span>

                  <h3>{service.title}</h3>

                  <p className="render-service-description">
                    {service.description}
                  </p>


                  <div className="render-features">

                    {service.features.map((feature) => (

                      <div
                        className="render-feature"
                        key={feature}
                      >
                        <span className="render-feature-dot" />
                        {feature}
                      </div>

                    ))}

                  </div>


                  <div className="render-card-bottom">
                    <span>VERTEX 360 · RENDERING</span>
                    <ArrowUpRight size={18} />
                  </div>

                </motion.article>

              );

            })}

          </div>

        </div>

      </section>



      {/* ==================================
          SOFTWARE SECTION
      ================================== */}

      <section className="render-software-section">

        <div className="render-container">

          <motion.div
            className="render-software-panel"
            {...reveal}
          >

            <div className="render-software-heading">

              <span className="render-section-label">
                TOOLS & SOFTWARE
              </span>

              <h2>
                Software used for this service
              </h2>

              <p>
                We use specialised 3D modelling and rendering
                applications to create realistic architectural
                imagery, detailed environments and immersive
                visual presentations.
              </p>

            </div>



            {/* SOFTWARE CARDS */}

            <div className="render-software-grid">

              {software.map((item, index) => (

                <motion.article
                  className="render-software-card"
                  key={item.name}
                  {...reveal}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                >

                  {/* SOFTWARE LOGO ARTWORK */}

                  <div
                    className={`render-software-logo ${item.className}`}
                    role="img"
                    aria-label={`${item.name} software mark`}
                  >

                    <span className="render-logo-text">
                      {item.shortName}
                    </span>

                    <span className="render-logo-decoration" />

                  </div>


                  {/* SOFTWARE DETAILS */}

                  <div className="render-software-info">

                    <span className="render-software-purpose">
                      {item.purpose}
                    </span>

                    <h3>{item.name}</h3>

                    <p>{item.description}</p>

                  </div>


                  <ArrowUpRight
                    className="render-software-arrow"
                    size={19}
                  />

                </motion.article>

              ))}

            </div>


            <div className="render-software-note">

              <span />

              <p>
                Powerful tools. Realistic visuals.
                Professional architectural presentation.
              </p>

            </div>

          </motion.div>

        </div>

      </section>



      {/* ==================================
          CTA SECTION
      ================================== */}

      <section className="render-cta">

        <div className="render-container">

          <div className="render-cta-content">

            <div>

              <span className="render-section-label">
                BRING YOUR DESIGN TO LIFE
              </span>

              <h2>
                Let's visualise
                <br />
                <span>your next idea.</span>
              </h2>

              <p>
                Have an architectural project in mind?
                Let us transform your concepts into
                compelling visual experiences.
              </p>

            </div>


            <Link
              to="/contact"
              className="render-cta-button"
            >
              START YOUR PROJECT
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>

      </section>


    </main>
  );
}
