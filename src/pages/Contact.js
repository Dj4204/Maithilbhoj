// Contact.jsx
import React, { useState } from "react";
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
setFormData({ ...formData, [e.target.name]: e.target.value });
};


const handleSubmit = (e) => {
e.preventDefault();


if (!formData.name || !formData.phone) {
alert("कृपया नाम और मोबाइल नंबर भरें।");
return;
}


const number = "918873982856"; // WhatsApp number with country code (India = 91)
const textLines = [
`Name: ${formData.name}`,
`Age: ${formData.age || "-"}`,
`Mobile: ${formData.phone}`,
`Reason: ${formData.reason || "-"}`,
`Message: ${formData.message || "-"}`,
`Location: ${formData.location || "-"}`,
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
<div className="contact-page">
<h2>🤝 हमारे साथ जुड़ें</h2>
<p>
आप भी <strong>MaithilBhoj</strong> का हिस्सा बन सकते हैं। नीचे दिया गया
form भरें और हमें बताएं कि आप किस रूप में जुड़ना चाहते हैं।
</p>


{/* Contact Form */}
<form className="contact-form" onSubmit={handleSubmit}>
<input
type="text"
name="name"
placeholder="आपका नाम"
value={formData.name}
onChange={handleChange}
required
/>
<input
type="tel"
name="phone"
placeholder="मोबाइल नंबर / WhatsApp"
value={formData.phone}
onChange={handleChange}
required
/>
<input
type="number"
name="age"
placeholder="आयु"
value={formData.age}
onChange={handleChange}
/>
<input
type="text"
name="location"
placeholder="स्थान / शहर"
value={formData.location}
onChange={handleChange}
/>


{/* Reason for Joining */}
<select
name="reason"
value={formData.reason}
onChange={handleChange}
>
<option value="">-- हमारे साथ जुड़ने का कारण चुनें --</option>
<option value="vendor">Vendor के रूप में</option>
<option value="investor">Investor के रूप में</option>
<option value="team">Team Member के रूप में</option>
<option value="other">अन्य कारण</option>
</select>


<textarea
name="message"
placeholder="थोड़ा और बताएं (optional)"
value={formData.message}
onChange={handleChange}
></textarea>
<button type="submit" className="contact-btn">WhatsApp पर भेजें ✅</button>
</form>
</div>
);
}