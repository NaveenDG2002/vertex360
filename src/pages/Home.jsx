
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

import clients from "../data/clients";

// Hero image
import heroImage from "../assets/vertex-hero.png";

// Service category images
import presentationImage from "../assets/services/architectural-presentation.jpg";
import renderingImage from "../assets/services/renderings.jpg";
import modelsImage from "../assets/services/models.jpg";
import interiorImage from "../assets/services/interior-design.jpg";

// Styles
import "./Home.css";


// ========================================
// SERVICE CATEGORIES
// ========================================

const categories = [
  {
    number: "01",
    title: "Architectural Presentation",
    tag: "DESIGN COMMUNICATION",

    description:
      "Communicate design intent with polished presentation panels, material studies, colour explorations, mood boards, banners and 2D artwork.",

    image: presentationImage,

    path: "/architectural-presentation",
  },

  {
    number: "02",
    title: "Renderings",
    tag: "3D VISUALISATION",

    description:
      "Bring proposed spaces to life through detailed 3D still images and immersive walkthrough experiences.",

    image: renderingImage,

    path: "/rendering",
  },

  {
    number: "03",
    title: "Models",
    tag: "PHYSICAL MODEL MAKING",

    description:
      "Explore physical scale models, from 3D-printed and handmade models to detailed interior and exterior representations.",

    image: modelsImage,

    path: "/models",
  },

  {
    number: "04",
    title: "Interior Design",
    tag: "INTERIOR SPACES",

    description:
      "Plan thoughtful interiors with considered space planning, furniture selection and customised furniture concepts.",

    image: interiorImage,

    path: "/interior-design",
  },
];


// ========================================
// SCROLL ANIMATION
// ========================================

const reveal = {
  initial: {
    opacity: 0,
    y: 24,
  },

  whileInView: {
    opacity: 1,
    y: 0,
  },

  viewport: {
    once: true,
    amount: 0.12,
  },

  transition: {
    duration: 0.6,
  },
};


// ========================================
// HOME COMPONENT
// ========================================

export default function Home() {
  return (
    <main className="v360-home">


      {/* ==================================
          HERO SECTION
      ================================== */}

      <section className="hero-home">

        <img
          src={heroImage}
          alt="Vertex 360 architectural visualisation and model making"
          className="hero-bg-image"
        />

        <div className="hero-overlay" />

        <div className="container hero-container">

          <motion.div
            className="hero-content"

            initial={{
              opacity: 0,
              y: 30,
            }}

            animate={{
              opacity: 1,
              y: 0,
            }}

            transition={{
              duration: 0.9,
            }}
          >

            <span className="hero-kicker">
              ARCHITECTURE · VISUALIZATION · MODEL MAKING
            </span>


            <h1>
              From Concept
              <br />
              <span>To Reality.</span>
            </h1>


            <p className="hero-lead">
              We turn architectural ideas into clear, compelling
              presentations, photorealistic renderings, physical
              scale models and thoughtfully designed interiors.
            </p>


            <div className="hero-actions">

              <Link
                to="/contact"
                className="btn-primary"
              >
                START A PROJECT
                <ArrowUpRight size={16} />
              </Link>


              <Link
                to="/project-flow"
                className="btn-outline"
              >
                EXPLORE OUR PROCESS
                <ArrowRight size={15} />
              </Link>

            </div>


            {/* HERO SERVICE HIGHLIGHTS */}

            <div className="hero-services">

              <div>
                <strong>04</strong>
                <span>Service categories</span>
              </div>

              <div>
                <strong>360°</strong>
                <span>Visual thinking</span>
              </div>

              <div>
                <strong>01</strong>
                <span>Standard of craft</span>
              </div>

            </div>

          </motion.div>

        </div>


        {/* HERO BOTTOM LABEL */}

        <div className="hero-bottom-label">

          <span>VERTEX 360</span>

          <span>
            ARCHITECTURAL VISUALIZATION · SRI LANKA
          </span>

        </div>

      </section>



      {/* ==================================
          CLIENT TRUST STRIP
      ================================== */}

      



      {/* ==================================
          FOUR MAIN SERVICE CATEGORIES
      ================================== */}

      <section
        className="section-pad v360-categories"
        id="our-services"
      >

        <div className="container">


          {/* SECTION HEADING */}

          <motion.div
            className="section-heading"
            {...reveal}
          >

            <div>

              <span className="eyebrow">
                WHAT WE DO
              </span>

              <h2>
                One vision.
                <br />
                Four specialist services.
              </h2>

            </div>


            <p>
              From the first design presentation to the final
              physical model, we create visual tools that help
              ideas become easier to understand, review and
              experience.
            </p>

          </motion.div>



          {/* SERVICE CATEGORY GRID */}

          <div className="v360-category-grid">

            {categories.map((category, index) => (

              <motion.article
                className="v360-category-card"
                key={category.path}

                {...reveal}

                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
              >

                <Link
                  to={category.path}
                  className="v360-category-link"

                  aria-label={`Explore ${category.title}`}
                >


                  {/* CATEGORY IMAGE */}

                  <div className="v360-category-image-wrap">

                    <img
                      src={category.image}
                      alt={category.title}
                      loading="lazy"
                    />


                    <span className="v360-category-number">
                      {category.number}
                    </span>


                    <span className="v360-category-arrow">
                      <ArrowUpRight size={21} />
                    </span>

                  </div>



                  {/* CATEGORY INFORMATION */}

                  <div className="v360-category-content">


                    <span className="v360-category-tag">
                      {category.tag}
                    </span>


                    <h3>
                      {category.title}
                    </h3>


                    <p>
                      {category.description}
                    </p>


                    {/* EXPLORE BUTTON */}

                    <span className="v360-category-cta">

                      EXPLORE SERVICE

                      <ArrowRight size={14} />

                    </span>

                  </div>

                </Link>

              </motion.article>

            ))}

          </div>

        </div>

      </section>



      {/* ==================================
          CONTACT CALL TO ACTION
      ================================== */}

      <section className="cta-band">

        <div className="container cta-inner">


          <div>

            <h2>
              Have a project taking shape?
            </h2>


            <p>
              Tell us about your brief. We'll help you choose
              the right presentation, visualisation or
              model-making service.
            </p>

          </div>



          <Link
            to="/contact"
            className="btn-dark"
          >

            LET'S TALK

            <ArrowUpRight
              size={15}
              style={{
                display: "inline",
                verticalAlign: "middle",
              }}
            />

          </Link>


        </div>

      </section>


    </main>
  );
}
