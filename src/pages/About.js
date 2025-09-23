import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import "./About.css";

export default function About() {
  const [countExp, setCountExp] = useState(0);
  const [countEvents, setCountEvents] = useState(0);

  // Counter animation
  useEffect(() => {
    let expInterval = setInterval(() => {
      setCountExp((prev) => (prev < 15 ? prev + 1 : 15));
    }, 100);

    let eventsInterval = setInterval(() => {
      setCountEvents((prev) => (prev < 100 ? prev + 5 : 100));
    }, 50);

    return () => {
      clearInterval(expInterval);
      clearInterval(eventsInterval);
    };
  }, []);

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="shimmer-text"
        >
          हम कौन हैं?
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          हर आयोजन का एकमात्र समाधान — <span>Bhoj Wala</span>
        </motion.p>
        <p style={{ marginTop: "1rem", fontSize: "1.1rem", color: "#ffae00" }}>
          मिथिला की परंपरा से प्रेरित, बिहार के आयोजनों का भविष्य ✨
        </p>

        <motion.a
          href="/contact"
          className="hero-cta"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Join Bhoj Wala 🚀
        </motion.a>
      </section>

      {/* Intro */}
      <section className="about-intro">
        <div className="intro-cards">
          {[
            "Bhoj Wala एक emerging startup है जो Bihar Startup Policy के अंतर्गत पंजीकरण की प्रक्रिया में है। हमारा उद्देश्य है कि हर प्रकार का आयोजन — शादी, भोज, सांस्कृतिक उत्सव या corporate events — को एक ही जगह से आसान, पारदर्शी और आधुनिक तरीके से plan और manage किया जा सके।",
            "फिलहाल यह platform development stage में है। हमारी टीम technology, cultural values और modern event management practices को जोड़कर एक ऐसा solution बना रही है, जो आने वाले समय में Bihar और Mithila में आयोजनों का सबसे भरोसेमंद नाम बनेगा।",
            "अभी हम events organize नहीं कर रहे हैं, लेकिन आप इस journey का हिस्सा बन सकते हैं। Bhoj Wala सिर्फ एक business नहीं, बल्कि मिथिला की परंपरा और आधुनिकता को जोड़ने का movement है।",
          ].map((text, i) => (
            <motion.div
              className="intro-card"
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ rotate: 1, scale: 1.05 }}
            >
              <p>{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission">
        <h2>हमारा मिशन और विज़न</h2>
        <div className="mission-vision">
          <motion.div
            className="mission"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px #22ff88" }}
          >
            <h3>🎯 मिशन</h3>
            <p>हर आयोजन को hassle-free, cultural और यादगार बनाना।</p>
          </motion.div>
          <motion.div
            className="vision"
            whileHover={{ scale: 1.05, boxShadow: "0 0 20px #8844ff" }}
          >
            <h3>🌟 विज़न</h3>
            <p>
              मिथिला की परंपरा और modern सुविधा को जोड़कर event management का नया
              standard सेट करना।
            </p>
          </motion.div>
        </div>
      </section>

      {/* Achievements */}
      <section className="about-achievements">
        <h2>हमारी उपलब्धियाँ</h2>
        <div className="achievements-cards">
          <motion.div
            className="card"
            whileHover={{ scale: 1.1, boxShadow: "0 0 25px gold" }}
          >
            <h3>{countExp}+</h3>
            <p>वर्षों का अनुभव</p>
          </motion.div>
          <motion.div
            className="card"
            whileHover={{ scale: 1.1, boxShadow: "0 0 25px gold" }}
          >
            <h3>{countEvents}+</h3>
            <p>सफल भोज एवं उत्सव</p>
          </motion.div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="about-roadmap">
        <h2>भविष्य की योजना</h2>
        <div className="roadmap-timeline">
          {[
            { year: "2025", text: "🚀 Beta Launch — शुरुआती version को select users के लिए live करना।" },
            { year: "2026", text: "🌍 Expansion — बिहार और मिथिला में full-scale services शुरू करना।" },
            { year: "2027", text: "🏆 Recognition — North India में cultural event management का trusted brand बनना।" },
            { year: "2028+", text: "🌐 National Reach — पूरे भारत में traditional + modern events का नया standard सेट करना।" },
          ].map((step, i) => (
            <motion.div
              key={i}
              className="roadmap-step"
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              <h3>{step.year}</h3>
              <p>{step.text}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
