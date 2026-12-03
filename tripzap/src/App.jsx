import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Preloader from "./components/Preloader.jsx";
import Topbar from "./components/Topbar.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ChatWidget from "./components/ChatWidget.jsx";
import Home from "./pages/Home.jsx";
import HomeTwo from "./pages/HomeTwo.jsx";
import YachtsPage from "./pages/YachtsPage.jsx";
import DestinationsPage from "./pages/DestinationsPage.jsx";
import DestinationDetailsPage from "./pages/DestinationDetailsPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";


function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const location = useLocation();

  return (
    <>
      <Preloader />
      <ScrollToTop />
      <Topbar />
      <Navbar />
      <main key={location.pathname} className="page-transition">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home-two" element={<HomeTwo />} />
          <Route path="/our-yachts" element={<YachtsPage />} />
          <Route path="/destinations" element={<DestinationsPage />} />
          <Route path="/destination-details" element={<DestinationDetailsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <ChatWidget />
    </>
  );
}
