import React, { Suspense, useEffect } from "react";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Lenis from "@studio-freight/lenis";

import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Siteroutes from "./components/Siteroutes";
import Scrolltotop from "./components/Scrolltotop";
import ScrollToTopButton from "./components/ScrollToTopButton";
import "./App.css";

function App() {
  const location = useLocation();

useEffect(() => {
  const scrollContainer = document.querySelector(".scroll-wrapper");

  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    direction: "vertical",
    wrapper: scrollContainer, // <-- target scroll container
    content: scrollContainer.querySelector("main") // <-- content inside
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  return () => lenis.destroy();
}, []);


  // Set --vh for older browsers
  useEffect(() => {
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
    const supportsDvh = CSS.supports('height', '100dvh');
    if (!supportsDvh) {
      const handleResize = () => {
        const newVh = window.innerHeight * 0.01;
        document.documentElement.style.setProperty('--vh', `${newVh}px`);
      };
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  const noLayoutRoutes = [
    "/adminlogin", "/admindashboard", "/adminpackages", "/adminpackageupdate",
    "/adminhotels", "/adminhotelsupdate", "/adminvisa", "/adminvisaupdate",
    "/adminflights", "/adminflightupdate", "/adminqueries", "/adminchangepassword",
    "/adminactivities", "/adminactivitiesupdate", "/visadocuments", "/admincontactqueries"
  ];

  const hideLayout = noLayoutRoutes.some(path =>
    location.pathname.startsWith(path)
  );

  return (
    <div className="scroll-wrapper">
      <Scrolltotop />
      <ScrollToTopButton/>
      {!hideLayout && <Navbar />}
      <main>
        <Suspense fallback={<div className="page-loader"><p>Loading...</p></div>}>
          <Siteroutes />
        </Suspense>
      </main>
      {!hideLayout && <Footer />}
      <ToastContainer />
    </div>
  );
}

export default App;
