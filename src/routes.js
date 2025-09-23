import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/common/Navbar";  // सही folder में रखो
import Footer from "./components/common/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";

function AppRoutes() {
  return (
    <BrowserRouter>
      {/* ✅ Navbar हर पेज पर */}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* ✅ Footer हर पेज पर */}
      <Footer />
    </BrowserRouter>
  );
}

export default AppRoutes;
