
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import presentationImage from "../assets/services/architectural-presentation.jpg";
import renderingImage from "../assets/services/renderings.jpg";
import modelsImage from "../assets/services/models.jpg";
import interiorImage from "../assets/services/interior-design.jpg";

import "./Services.css";

const services = [
  {
    number: "01",
    title: "Architectural Presentation",
    category: "DESIGN COMMUNICATION",
    description:
      "Professional architectural presentation panels, material studies, colour explorations, mood boards, presentation banners and 2D artwork.",
    image: presentationImage,
    path: "/architectural-presentation",
    keywords: [
      "Presentation Panels",
      "Material Charts",
      "Colour Change",
      "Mood Boards",
      "Presentation Banners",
      "2D Arts",
    ],
  },

  {
    number: "02",
    title: "Renderings",
    category: "3D VISUALISATION",
    description:
      "Transform architectural concepts into realistic visual experiences through detailed 3D images and immersive walkthrough presentations.",
    image: renderingImage,
    path: "/rendering",
    keywords: [
      "3D Images",
      "Walkthroughs",
    ],
  },

  {
    number: "03",
    title: "Models",
    category: "PHYSICAL MODEL MAKING",
    description:
      "Carefully crafted architectural scale models, combining 3D printing and handmade craftsmanship to represent interior and exterior designs.",
    image: modelsImage,
    path: "/models",
    keywords: [
      "3D Printed Models",
      "Handmade Models",
      "Interior Models",
      "Exterior Models",
    ],
  },

  {
    number: "04",
    title: "Interior Design",
    category: "INTERIOR SPACES",
    description:
      "Create functional and visually balanced interiors through thoughtful space planning, furniture selection and customised furniture concepts.",
    image: interiorImage,
    path: "/interior-design",
    keywords: [
      "Space Planning",
      "Furniture Selection",
      "Custom Furniture",
    ],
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
    amount: 0.12,
  },
};

export default function Services() {
  return (
    <main className="services-page">

      {/* PAGE HERO */}

      <section className="services-hero">

        <div className="container">

          <motion.div
            className="services-hero-content"

            initial={{
              opacity: 0,
              y: 25,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.8,
            }}
          >

            <span className="services-eyebrow">
              VERTEX 360 · OUR SERVICES
            </span>

            <h1>
              Turning ideas
              <br />
              <span>into reality.</span>
            </h1>

            <p>
              Explore our specialist architectural services,
              combining creativity, technical precision and
              thoughtful craftsmanship to bring every project
              to life.
            </p>

            <a
              href="#service-list"
              className="services-explore"
            >
              EXPLORE OUR SERVICES
              <ArrowRight size={16} />
            </a>

          </motion.div>


          <div className="services-hero-bottom">
            <span>04 SPECIALIST SERVICES</span>
            <span>ARCHITECTURE · VISUALISATION · MODEL MAKING</span>
          </div>

        </div>

      </section>


      {/* SERVICES INTRODUCTION */}

      <section
        className="services-list-section"
        id="service-list"
      >

        <div className="container">

          <motion.div
            className="services-section-heading"
            {...reveal}
            transition={{ duration: 0.65 }}
          >

            <div>

              <span className="services-small-label">
                WHAT WE OFFER
              </span>

              <h2>
                Explore our
                <br />
                specialist services.
              </h2>

            </div>

            <p>
              Every project has a different vision. Discover
              our services and find the right solution to
              communicate, develop and present your ideas.
            </p>

          </motion.div>


          {/* SERVICE CARDS */}

          <div className="services-page-grid">

            {services.map((service, index) => (

              <motion.article
                className="services-page-card"
                key={service.path}

                {...reveal}

                transition={{
                  duration: 0.65,
                  delay: index * 0.08,
                }}
              >

                <Link
                  to={service.path}
                  className="services-page-card-link"
                >

                  {/* IMAGE */}

                  <div className="services-page-image">

                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                    />

                    <span className="services-page-number">
                      {service.number}
                    </span>

                    <span className="services-page-arrow">
                      <ArrowUpRight size={23} />
                    </span>

                  </div>


                  {/* CONTENT */}

                  <div className="services-page-content">

                    <span className="services-page-category">
                      {service.category}
                    </span>

                    <h3>
                      {service.title}
                    </h3>

                    <p>
                      {service.description}
                    </p>


                    {/* SERVICE KEYWORDS */}

                    <div className="services-keywords">

                      {service.keywords.map((keyword) => (
                        <span key={keyword}>
                          {keyword}
                        </span>
                      ))}

                    </div>


                    {/* EXPLORE LINK */}

                    <div className="services-page-explore">

                      <span>EXPLORE SERVICE</span>

                      <ArrowRight size={16} />

                    </div>

                  </div>

                </Link>

              </motion.article>

            ))}

          </div>

        </div>

      </section>


      {/* BOTTOM CTA */}

      <section className="services-cta">

        <div className="container services-cta-inner">

          <div>

            <span className="services-small-label">
              LET'S WORK TOGETHER
            </span>

            <h2>
              Have a vision?
              <br />
              Let's bring it to life.
            </h2>

            <p>
              Tell us about your next project and discover
              how Vertex 360 can help.
            </p>

          </div>

          <Link
            to="/contact"
            className="services-cta-button"
          >
            START A PROJECT
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </section>

    </main>
  );
}
