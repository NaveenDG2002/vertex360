
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  PanelsTopLeft,
  Palette,
  SwatchBook,
  Image,
  Presentation,
  Shapes,
  Layers,
} from "lucide-react";
import { Link } from "react-router-dom";

import "./ArchitecturalPresentation.css";

const presentationServices = [
  {
    number: "01",
    title: "Presentation Panels",
    description:
      "Professionally arranged architectural presentation panels combining drawings, renderings, layouts and project information into a clear visual story.",
    icon: PanelsTopLeft,
  },
  {
    number: "02",
    title: "Material Charts",
    description:
      "Carefully curated material selections, textures and finishes presented through organised material boards to communicate the character of a design.",
    icon: Layers,
  },
  {
    number: "03",
    title: "Colour Studies",
    description:
      "Explore different colour combinations, finishes and visual treatments to establish the right atmosphere and identity for architectural spaces.",
    icon: Palette,
  },
  {
    number: "04",
    title: "Mood Boards",
    description:
      "Curated visual references, textures, colours and atmosphere that establish a consistent concept for a space or project.",
    icon: SwatchBook,
  },
  {
    number: "05",
    title: "Presentation Banners",
    description:
      "Large-format banners and display graphics prepared for project launches, exhibitions, client meetings and presentations.",
    icon: Presentation,
  },
  {
    number: "06",
    title: "2D Arts",
    description:
      "Supporting 2D artwork, diagrams, illustrations and graphic elements that make architectural information easier to communicate.",
    icon: Shapes,
  },
];

const software = [
  {
    name: "Adobe Illustrator",
    shortName: "Ai",
    className: "adobe-illustrator",
    description:
      "Vector graphics, layouts, diagrams and presentation artwork.",
    purpose: "GRAPHIC DESIGN & VECTOR ARTWORK",
  },
  {
    name: "Adobe Photoshop",
    shortName: "Ps",
    className: "adobe-photoshop",
    description:
      "Image editing, compositing, colour correction and visual refinement.",
    purpose: "IMAGE EDITING & VISUAL COMPOSITION",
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

export default function ArchitecturalPresentation() {
  return (
    <main className="ap-page">

      {/* PAGE HERO */}

      <section className="ap-hero">

        <div className="ap-container">

          <motion.div
            className="ap-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >

            <span className="ap-eyebrow">
              VERTEX 360 · DESIGN COMMUNICATION
            </span>

            <h1>
              Architectural
              <br />
              <span>Presentation.</span>
            </h1>

            <p>
              Transform architectural concepts into clear,
              compelling visual presentations. We combine
              graphic design, material exploration and
              creative layouts to communicate every design
              idea with precision.
            </p>

            <a
              href="#presentation-services"
              className="ap-hero-link"
            >
              EXPLORE OUR SERVICES
              <ArrowRight size={16} />
            </a>

          </motion.div>

          <div className="ap-hero-footer">
            <span>ARCHITECTURE</span>
            <span>GRAPHIC DESIGN</span>
            <span>VISUAL COMMUNICATION</span>
          </div>

        </div>

      </section>


      {/* INTRODUCTION */}

      <section
        className="ap-intro"
        id="presentation-services"
      >

        <div className="ap-container">

          <motion.div
            className="ap-section-heading"
            {...reveal}
            transition={{ duration: 0.65 }}
          >

            <div>

              <span className="ap-section-label">
                WHAT WE CREATE
              </span>

              <h2>
                Ideas presented.
                <br />
                Visions communicated.
              </h2>

            </div>

            <p>
              Every architectural project deserves a clear
              visual identity. Our presentation services help
              organise design information and communicate
              concepts through carefully crafted visual materials.
            </p>

          </motion.div>


          {/* PRESENTATION SERVICE CARDS */}

          <div className="ap-service-grid">

            {presentationServices.map((service, index) => {

              const Icon = service.icon;

              return (
                <motion.article
                  className="ap-service-card"
                  key={service.number}
                  {...reveal}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.07,
                  }}
                >

                  <div className="ap-card-top">

                    <span className="ap-service-number">
                      {service.number}
                    </span>

                    <div className="ap-service-icon">
                      <Icon size={25} strokeWidth={1.3} />
                    </div>

                  </div>

                  <div className="ap-service-content">

                    <h3>{service.title}</h3>

                    <p>{service.description}</p>

                  </div>

                  <div className="ap-card-bottom">
                    <span>ARCHITECTURAL PRESENTATION</span>
                    <ArrowUpRight size={17} />
                  </div>

                </motion.article>
              );
            })}

          </div>

        </div>

      </section>


      {/* SOFTWARE SECTION */}

      <section className="ap-software-section">

        <div className="ap-container">

          <motion.div
            className="ap-software-heading"
            {...reveal}
          >

            <span className="ap-section-label">
              TOOLS & SOFTWARE
            </span>

            <h2>
              Software used for this service
            </h2>

            <p>
              We use specialist tools to develop clear,
              consistent and presentation-ready work.
              These are the software tools associated
              with this service.
            </p>

          </motion.div>


          {/* SOFTWARE CARDS */}

          <div className="ap-software-grid">

            {software.map((item, index) => (

              <motion.article
                className="ap-software-card"
                key={item.name}
                {...reveal}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >

                {/* CUSTOM SOFTWARE LOGO */}

                <div
                  className={`ap-software-logo ${item.className}`}
                  aria-label={`${item.name} logo`}
                >
                  <span>{item.shortName}</span>
                </div>


                {/* SOFTWARE INFORMATION */}

                <div className="ap-software-info">

                  <span className="ap-software-purpose">
                    {item.purpose}
                  </span>

                  <h3>{item.name}</h3>

                  <p>{item.description}</p>

                </div>

                <ArrowUpRight
                  className="ap-software-arrow"
                  size={19}
                />

              </motion.article>

            ))}

          </div>

          <div className="ap-software-note">
            <span className="ap-note-line" />
            <p>
              Creative tools. Professional presentation.
              Thoughtful visual communication.
            </p>
          </div>

        </div>

      </section>


      {/* CTA SECTION */}

      <section className="ap-cta-section">

        <div className="ap-container">

          <div className="ap-cta-content">

            <div>

              <span className="ap-section-label">
                START YOUR NEXT PROJECT
              </span>

              <h2>
                Have a design
                <br />
                <span>to communicate?</span>
              </h2>

              <p>
                Let us help transform your architectural
                ideas into professional presentation materials.
              </p>

            </div>

            <Link
              to="/contact"
              className="ap-cta-button"
            >
              DISCUSS YOUR PROJECT
              <ArrowUpRight size={17} />
            </Link>

          </div>

        </div>

      </section>

    </main>
  );
}
