import React from "react";
import "./About.css";

export default function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>हम कौन हैं?</h1>
        <p>
          हर आयोजन का एकमात्र समाधान — <span>MaithilBhoj</span>
        </p>
        <p style={{ marginTop: "1rem", fontSize: "1.1rem", color: "#ffae00" }}>
          मिथिला की परंपरा से प्रेरित, बिहार के आयोजनों का भविष्य ✨
        </p>
      </section>

      {/* Company Intro */}
      <section className="about-intro">
        <div className="intro-cards">
          <div className="intro-card">
            <p>
              <strong>MaithilBhoj</strong> एक emerging startup है जो{" "}
              <span style={{ color: "#ffd700", fontWeight: "600" }}>
                Bihar Startup Policy
              </span>{" "}
              के अंतर्गत पंजीकरण की प्रक्रिया में है।
              <br />
              हमारा उद्देश्य है कि हर प्रकार का आयोजन — शादी, भोज, सांस्कृतिक
              उत्सव या corporate events — को एक ही जगह से आसान, पारदर्शी और
              आधुनिक तरीके से plan और manage किया जा सके।
            </p>
          </div>

          <div className="intro-card">
            <p>
              फिलहाल यह platform development stage में है।
              <br />
              हमारी टीम technology, cultural values और modern event management
              practices को जोड़कर एक ऐसा solution बना रही है, जो आने वाले समय
              में <strong>Bihar और Mithila</strong> में आयोजनों का सबसे भरोसेमंद
              नाम बनेगा।
              <br />
              जैसे ही funding और resources उपलब्ध होंगे, हम full-scale services
              शुरू करेंगे।
            </p>
          </div>

          <div className="intro-card">
            <p>
              अभी हम events organize नहीं कर रहे हैं, लेकिन आप इस journey का हिस्सा
              बन सकते हैं।
              <br />
              <span style={{ color: "#ffae00", fontWeight: "600" }}>
                MaithilBhoj सिर्फ एक business नहीं, बल्कि मिथिला की परंपरा और
                आधुनिकता को जोड़ने का movement है।
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-mission">
        <h2>हमारा मिशन और विज़न</h2>
        <div className="mission-vision">
          <div className="mission">
            <h3>🎯 मिशन</h3>
            <p>हर आयोजन को hassle-free, cultural और यादगार बनाना।</p>
          </div>
          <div className="vision">
            <h3>🌟 विज़न</h3>
            <p>
              मिथिला की परंपरा और modern सुविधा को जोड़कर event management का नया
              standard सेट करना।
            </p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="about-achievements">
        <h2>हमारी उपलब्धियाँ</h2>
        <div className="achievements-cards">
          <div className="card">
            <h3>15+</h3>
            <p>वर्षों का अनुभव</p>
          </div>
          <div className="card">
            <h3>100+</h3>
            <p>सफल भोज एवं उत्सव</p>
          </div>
        </div>
      </section>

      {/* Future Roadmap */}
      <section className="about-roadmap">
        <h2>भविष्य की योजना</h2>
        <div className="roadmap-timeline">
          <div className="roadmap-step">
            <h3>2025</h3>
            <p>🚀 Beta Launch — शुरुआती version को select users के लिए live करना।</p>
          </div>
          <div className="roadmap-step">
            <h3>2026</h3>
            <p>🌍 Expansion — बिहार और मिथिला में full-scale services शुरू करना।</p>
          </div>
          <div className="roadmap-step">
            <h3>2027</h3>
            <p>🏆 Recognition — North India में cultural event management का trusted brand बनना।</p>
          </div>
          <div className="roadmap-step">
            <h3>2028+</h3>
            <p>🌐 National Reach — पूरे भारत में traditional + modern events का नया standard सेट करना।</p>
          </div>
        </div>
      </section>
    </div>
  );
}
