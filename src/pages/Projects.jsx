
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from "lucide-react";
import { Link } from "react-router-dom";

// PROJECT IMAGES
import mainImage from "../assets/projects/school-kitchen/main.jpeg";
import frontView from "../assets/projects/school-kitchen/front-view.jpeg";
import frontDetail from "../assets/projects/school-kitchen/front-detail.jpeg";
import vertexPlaque from "../assets/projects/school-kitchen/vertex-plaque.jpeg";
import entrance from "../assets/projects/school-kitchen/entrance.jpeg";
import kitchenPlaque from "../assets/projects/school-kitchen/school-kitchen-plaque.jpeg";
import facade from "../assets/projects/school-kitchen/facade.jpeg";

// PROJECT IMAGE DETAILS
const images = [
  {
    src: mainImage,
    title: "Complete Model",
    description: "An overall view of the architectural scale model."
  },
  {
    src: frontView,
    title: "Front Perspective",
    description: "The building's exterior form and entrance layout."
  },
  {
    src: frontDetail,
    title: "Architectural Details",
    description: "A closer look at the building's exterior elements."
  },
  {
    src: vertexPlaque,
    title: "Vertex 360 Presentation",
    description: "The project presentation and identification plaque."
  },
  {
    src: entrance,
    title: "Entrance & Walkway",
    description: "Entrance detailing and external walkway."
  },
  {
    src: kitchenPlaque,
    title: "Project Identification",
    description: "The School Kitchen project identification."
  },
  {
    src: facade,
    title: "Facade Details",
    description: "Windows, doors and facade elements."
  }
];

const reveal = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.65 }
};

export default function Projects() {
  const [activeImage, setActiveImage] = useState(null);

  // LIGHTBOX CONTROLS
  const closeLightbox = useCallback(() => {
    setActiveImage(null);
  }, []);

  const showNext = useCallback(() => {
    setActiveImage((current) =>
      current === null ? null : (current + 1) % images.length
    );
  }, []);

  const showPrevious = useCallback(() => {
    setActiveImage((current) =>
      current === null
        ? null
        : (current - 1 + images.length) % images.length
    );
  }, []);

  // KEYBOARD NAVIGATION
  useEffect(() => {
    if (activeImage === null) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage, closeLightbox, showNext, showPrevious]);

  return (
    <main className="projects-page">

      {/* =================================
          PAGE HERO
      ================================= */}

      <section className="page-hero projects-hero">
        <div className="container">

          <motion.div
            className="projects-hero-content"
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <span className="eyebrow">
              OUR PORTFOLIO / SELECTED WORK
            </span>

            <h1>
              Ideas shaped into
              <br />
              <span className="gold">real experiences.</span>
            </h1>

            <p>
              Explore selected work from Vertex 360, showcasing
              our approach to architectural modelling, design
              presentation and visual craftsmanship.
            </p>
          </motion.div>

          <div className="projects-hero-bottom">
            <span>VERTEX 360 / PORTFOLIO</span>
            <span>01 — FEATURED PROJECT</span>
          </div>

        </div>
      </section>

      {/* =================================
          FEATURED PROJECT
      ================================= */}

      <section className="projects-content section-pad">
        <div className="container">

          {/* PROJECT HEADING */}

          <motion.div
            className="project-feature-heading"
            {...reveal}
          >
            <div>
              <span className="eyebrow">
                FEATURED PROJECT / 01
              </span>

              <h2>
                School Kitchen<span className="gold">.</span>
              </h2>

              <p className="muted">
                Physical Architectural Scale Model
              </p>
            </div>

            <div className="project-index">
              <span>01</span>
              <small>FEATURED WORK</small>
            </div>
          </motion.div>

          {/* FEATURED IMAGE + PROJECT INFORMATION */}

          <div className="project-overview-layout">

            <motion.button
              type="button"
              className="project-main-image"
              onClick={() => setActiveImage(0)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              aria-label="View complete School Kitchen model"
            >
              <img
                src={mainImage}
                alt="School Kitchen physical architectural scale model"
              />

              <span className="image-view-label">
                <Maximize2 size={15} />
                EXPLORE PROJECT
              </span>
            </motion.button>

            <motion.aside
              className="project-info-panel"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="eyebrow">
                PROJECT OVERVIEW
              </span>

              <h3>
                Bringing architectural concepts into physical form.
              </h3>

              <p>
                This physical scale model presents a school kitchen
                building through carefully assembled architectural
                elements.
              </p>

              <p>
                The model showcases its roof structure, exterior
                facade, entrance, windows, walkway and supporting
                details.
              </p>

              <div className="project-info-divider" />

              <div className="project-info-detail">
                <span>PROJECT TYPE</span>
                <strong>Physical Scale Model</strong>
              </div>

              <div className="project-info-detail">
                <span>SERVICE</span>
                <strong>Architectural Modelling</strong>
              </div>

              <div className="project-info-detail">
                <span>GALLERY</span>
                <strong>07 Photographs</strong>
              </div>

            </motion.aside>

          </div>

          {/* =================================
              PROJECT GALLERY
          ================================= */}

          <motion.div
            className="project-gallery-heading"
            {...reveal}
          >
            <div>
              <span className="eyebrow">
                VISUAL COLLECTION
              </span>

              <h3>
                Details & Perspectives
                <span className="gold">.</span>
              </h3>
            </div>

            <span>01 — 07 / PROJECT IMAGES</span>
          </motion.div>

          <div className="project-gallery">

            {images.slice(1).map((image, index) => (
              <motion.button
                type="button"
                key={image.title}
                className="project-gallery-item"
                onClick={() => setActiveImage(index + 1)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.08
                }}
                aria-label={`View ${image.title}`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                />

                <span className="gallery-overlay">
                  <span>
                    <small>
                      PROJECT DETAIL / 0{index + 2}
                    </small>

                    <strong>{image.title}</strong>
                  </span>

                  <Maximize2 size={18} />
                </span>

              </motion.button>
            ))}

          </div>

        </div>
      </section>

      {/* =================================
          CONTACT CTA
      ================================= */}

      <section className="projects-cta">
        <div className="container projects-cta-inner">

          <div>
            <span className="eyebrow">
              HAVE A PROJECT IN MIND?
            </span>

            <h2>
              Let's create something
              <br />
              <span className="gold">worth presenting.</span>
            </h2>

            <p>
              Share your ideas with us. Let's bring your
              architectural vision to life.
            </p>
          </div>

          <Link to="/contact" className="btn-primary">
            DISCUSS YOUR PROJECT
            <ArrowUpRight size={16} />
          </Link>

        </div>
      </section>

      {/* =================================
          IMAGE LIGHTBOX
      ================================= */}

      <AnimatePresence>
        {activeImage !== null && (
          <motion.div
            className="project-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label="Project image viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >

            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image preview"
            >
              <X size={25} />
            </button>

            <button
              type="button"
              className="lightbox-arrow lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={29} />
            </button>

            <div
              className="lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImage}
                  src={images[activeImage].src}
                  alt={images[activeImage].title}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                />
              </AnimatePresence>

              <div className="lightbox-caption">
                <div>
                  <small>
                    {String(activeImage + 1).padStart(2, "0")} / 07
                  </small>

                  <h3>{images[activeImage].title}</h3>

                  <p>{images[activeImage].description}</p>
                </div>
              </div>

            </div>

            <button
              type="button"
              className="lightbox-arrow lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={29} />
            </button>

          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
}
