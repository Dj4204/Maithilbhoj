import React, { useState } from "react";
import { FaUser, FaPhone, FaMapMarkerAlt, FaRegCommentDots } from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    age: "",
    location: "",
    reason: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Phone input: only digits, max 10
    if (name === "phone") {
      const onlyNums = value.replace(/[^0-9]/g, "");
      if (onlyNums.length <= 10) {
        setFormData({ ...formData, [name]: onlyNums });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, phone, age, location, reason, message } = formData;

    // Check all fields
    if (!name || !phone || !age || !location || !reason || !message) {
      alert("कृपया सभी फ़ील्ड भरें।");
      return;
    }

    // Phone must be exactly 10 digits
    if (phone.length !== 10) {
      alert("मोबाइल नंबर 10 अंकों का होना चाहिए।");
      return;
    }

    const number = "918873982856";
    const textLines = [
      `Name: ${name}`,
      `Age: ${age}`,
      `Mobile: ${phone}`,
      `Reason: ${reason}`,
      `Message: ${message}`,
      `Location: ${location}`,
    ];

    const text = encodeURIComponent(textLines.join("\n"));
    const url = `https://wa.me/${number}?text=${text}`;
    window.open(url, "_blank");

    setFormData({
      name: "",
      phone: "",
      age: "",
      location: "",
      reason: "",
      message: "",
    });
  };

  return (
    <div className="contact-wrapper">
      <div className="contact-page">
        <h2>🤝 हमारे साथ जुड़ें</h2>
        <p>
          आप भी <strong className="highlight-text">BhojWala</strong> का हिस्सा बन सकते हैं। नीचे दिया गया form भरें और हमें बताएं कि आप किस रूप में जुड़ना चाहते हैं।
        </p>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-box">
            <FaUser className="icon" />
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
            <label>नाम *</label>
          </div>

          <div className="input-box">
            <FaPhone className="icon" />
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} maxLength={10} required />
            <label>मोबाइल नंबर *</label>
          </div>

          <div className="input-box">
            <input type="number" name="age" value={formData.age} onChange={handleChange} required />
            <label>आयु *</label>
          </div>

          <div className="input-box">
            <FaMapMarkerAlt className="icon" />
            <input type="text" name="location" value={formData.location} onChange={handleChange} required />
            <label>स्थान / शहर *</label>
          </div>

          <div className="input-box select-box">
            <select name="reason" value={formData.reason} onChange={handleChange} required>
              <option value="">-- हमारे साथ जुड़ने का कारण चुनें --</option>
              <option value="vendor">Vendor के रूप में</option>
              <option value="investor">Investor के रूप में</option>
              <option value="team">Team Member के रूप में</option>
              <option value="other">अन्य कारण</option>
            </select>
            <label>कारण *</label>
          </div>

          <div className="input-box">
            <FaRegCommentDots className="icon" />
            <textarea name="message" value={formData.message} onChange={handleChange} required></textarea>
            <label>थोड़ा और बताएं *</label>
          </div>

          <button type="submit" className="contact-btn">WhatsApp पर भेजें ✅</button>
        </form>
      </div>
    </div>
  );
}
