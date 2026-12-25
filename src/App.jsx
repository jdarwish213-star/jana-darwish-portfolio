import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./Components/layout/Navbar";
import Footer from "./Components/layout/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import NotFound from "./pages/NotFound";

const SiteLayout = ({ children, minimalNav = false, hideNav = false, hideFooter = false }) => (
  <>
    {!hideNav && <Navbar minimal={minimalNav} />}
    <main>{children}</main>
    {!hideFooter && <Footer />}
  </>
);

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <SiteLayout>
              <Home />
            </SiteLayout>
          }
        />
        <Route
          path="/projects"
          element={
            <SiteLayout minimalNav>
              <Projects />
            </SiteLayout>
          }
        />
        <Route
          path="*"
          element={
            <SiteLayout hideNav hideFooter>
              <NotFound />
            </SiteLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
