
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import { useEffect } from "react";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Existing Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import ProjectFlow from "./pages/ProjectFlow";

// Services Overview
import Services from "./pages/Services";

// Individual Service Pages
import ArchitecturalPresentation from "./pages/ArchitecturalPresentation";
import Rendering from "./pages/Rendering";
import Models from "./pages/Models";
import InteriorDesign from "./pages/InteriorDesign";


function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}


function AppLayout() {
  return (
    <>
      <ScrollToTop />

      <Navbar />

      <Routes>

        {/* MAIN WEBSITE PAGES */}

        <Route path="/" element={<Home />} />

        <Route path="/services" element={<Services />} />

        <Route path="/about" element={<About />} />

        <Route path="/projects" element={<Projects />} />

        <Route path="/contact" element={<Contact />} />

        <Route path="/project-flow" element={<ProjectFlow />} />


        {/* INDIVIDUAL SERVICE PAGES */}

        <Route
          path="/architectural-presentation"
          element={<ArchitecturalPresentation />}
        />

        <Route
          path="/rendering"
          element={<Rendering />}
        />

        <Route
          path="/models"
          element={<Models />}
        />

        <Route
          path="/interior-design"
          element={<InteriorDesign />}
        />

      </Routes>

      <Footer />
    </>
  );
}


export default function App() {
  return (
    <BrowserRouter>

      <div className="site-shell">
        <AppLayout />
      </div>

    </BrowserRouter>
  );
}
