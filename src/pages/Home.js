import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import confetti from "canvas-confetti";
import "./HomeSvg.css";

import ladoo from "../assets/images/ladoo.png";
import samosa from "../assets/images/samosa.png";
import balloons from "../assets/images/balloons.png";
import decoration from "../assets/images/decoration.png";
import fallingLeaves from "../assets/images/falling-leaves.png";
import kumbhKalash from "../assets/images/kumbhkalash.png";
import lotus from "../assets/images/lotus.png";
import pottery from "../assets/images/pottery.png";
import swastik from "../assets/images/swastika.png";
import tortillas from "../assets/images/tortillas.png";
import vaman from "../assets/images/vaman.png";
import xiaolongbao from "../assets/images/xiaolongbao.png";

const icons = [
  ladoo, samosa, balloons, decoration, fallingLeaves,
  kumbhKalash, lotus, pottery, swastik,
  tortillas, vaman, xiaolongbao,
];

// Floating icons
function FloatingIcons() {
  return (
    <div className="floating-container">
      {icons.map((icon, i) => (
        <motion.img
          key={i}
          src={icon}
          alt={`icon-${i}`}
          className="floating-icon"
          initial={{
            x: Math.random() * window.innerWidth - 100,
            y: Math.random() * window.innerHeight - 100,
            opacity: 0,
          }}
          animate={{
            x: [
              Math.random() * window.innerWidth - 100,
              Math.random() * window.innerWidth - 100,
            ],
            y: [
              Math.random() * window.innerHeight - 100,
              Math.random() * window.innerHeight - 100,
            ],
            opacity: [0, 1, 1, 0],
            rotate: [0, 20, -20, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 8,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
          style={{
            position: "absolute",
            width: 50 + Math.random() * 40,
            zIndex: 1,
          }}
        />
      ))}
    </div>
  );
}

// Confetti
function fireConfetti() {
  confetti({
    particleCount: 120,
    spread: 90,
    origin: { y: 0.8 },
    colors: ["#ff0099", "#8a3ffc", "#ffcc33", "#00e6e6"],
  });
}

export default function Home() {
  const navigate = useNavigate();

  const services = [
    { name: "पंडित", icon: "🕉" },
    { name: "टेंट / पंडाल", icon: "⛺" },
    { name: "हलवाई", icon: "🍲" },
    { name: "सजावट", icon: "🎀" },
    { name: "फोटोग्राफी", icon: "📸" },
    { name: "साउंड / DJ", icon: "🎶" },
    { name: "मेकअप आर्टिस्ट", icon: "💄" },
    { name: "मेहंदी आर्टिस्ट", icon: "🌿" },
    { name: "ज्वेलर", icon: "💍" },
    { name: "गिफ्ट शॉप", icon: "🎁" },
    { name: "कैटरिंग", icon: "🍛" },
    { name: "ट्रांसपोर्टेशन", icon: "🚐" },
    { name: "वेन्यू बुकिंग", icon: "🏛" },
    { name: "लाइटिंग", icon: "💡" },
    { name: "बैंड बाजा", icon: "🥁" },
  ];

  const handleJoinClick = () => {
    fireConfetti();
    setTimeout(() => navigate("/contact"), 1000);
  };

  return (
    <main className="home-page">
      <section className="hero-dark">
        <FloatingIcons />

        {/* Headline */}
        <motion.div
          className="svg-wrap"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <svg viewBox="0 0 1000 200" className="hero-svg-text">
            <defs>
              {/* Main gradient for underline */}
              <linearGradient id="gradStroke" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ff0099" />
                <stop offset="50%" stopColor="#ff33cc" />
                <stop offset="100%" stopColor="#8a3ffc" />
              </linearGradient>
            </defs>

            <text x="50%" y="50%" textAnchor="middle" className="svg-headline">
              BHOJ WALA — हर आयोजन एक जगह
            </text>

            {/* Main Underline */}
            <motion.path
              className="svg-underline"
              d="M120 150 C250 100, 400 170, 500 140 C620 110, 740 170, 880 150"
              fill="none"
              stroke="url(#gradStroke)"
              strokeLinecap="round"
              strokeWidth="6"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut", delay: 0.5 }}
            />

            {/* Spark Overlay ✨ */}
            <motion.path
              className="spark-line"
              d="M120 150 C250 100, 400 170, 500 140 C620 110, 740 170, 880 150"
              fill="none"
              stroke="gold"
            />
          </svg>
        </motion.div>

        {/* Description */}
        <motion.div
          className="hero-text-block"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <p className="lead">
            <strong className="floating-keyword">BHOJ WALA</strong> एक{" "}
            <span className="floating-keyword">डिजिटल प्लेटफ़ॉर्म</span> है जहाँ{" "}
            <span className="floating-keyword">शादी</span>,{" "}
            <span className="floating-keyword">मुंडन</span>,{" "}
            <span className="floating-keyword">उपनयन</span>,{" "}
            <span className="floating-keyword">गृहप्रवेश</span> और{" "}
            <span className="floating-keyword">सभी संस्कार</span> के लिए{" "}
            <span className="floating-keyword">VENDORS</span> और{" "}
            <span className="floating-keyword">SERVICES</span> एक ही जगह मिलते हैं।
          </p>

          {/* Services */}
          <motion.ul
            className="features"
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: { staggerChildren: 0.08 },
              },
            }}
          >
            {services.map((service, i) => (
              <motion.li
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  show: { opacity: 1, y: 0 },
                }}
                className="feature-item"
              >
                <span className="service-icon">{service.icon}</span>
                {service.name}
              </motion.li>
            ))}
          </motion.ul>

          {/* CTA */}
          <div className="cta-row">
            <motion.button
              className="cta-primary"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleJoinClick}
            >
              🤝 Join BhojWala
            </motion.button>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
