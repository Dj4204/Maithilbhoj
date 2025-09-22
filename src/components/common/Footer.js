import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";


export default function Footer() {
return (
<footer className="footer">
<div className="footer-container">
{/* Left side */}
<div className="footer-logo">
<h2>MaithilBhoj</h2>
<p>हर आयोजन का एकमात्र समाधान</p>
</div>


{/* Quick Links */}
<div className="footer-links">
<h4>Quick Links</h4>
<ul>
<li>
<Link to="/">Home</Link>
</li>
<li>
<Link to="/about">About</Link>
</li>
<li>
<Link to="/contact">Contact</Link>
</li>
</ul>
</div>


{/* Contact */}
<div className="footer-contact">
<h4>Contact Us</h4>
<p>📍 Manpanur, Benipatti, Madhubani, Bihar 847230</p>
<p>
📧 <a href="mailto:maithilbhoj@gmail.com">maithilbhoj@gmail.com</a>
</p>
<p>
📞 <a href="tel:+918873982856">+91 88739 82856</a> |{' '}
<a href="tel:+919153574106">+91 91535 74106</a>
</p>
</div>
</div>


{/* Bottom Bar */}
<div className="footer-bottom">
<p>© {new Date().getFullYear()} MaithilBhoj | All Rights Reserved</p>
</div>
</footer>
);
}