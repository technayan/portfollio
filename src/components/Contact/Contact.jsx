import SectionTab from "../SectionTab/SectionTab.jsx";
import personal from "../../data/personal.js";
import socialLinks from "../../data/social.js";
import { FiMail, FiPhone, FiMessageCircle } from "react-icons/fi";
import useReveal from "../../hooks/useReveal.js";
import ContactForm from "./ContactForm.jsx";
import "./Contact.css";

export default function Contact() {
  const revealRef = useReveal();
  const whatsappDigits = personal.whatsapp.replace(/[^\d]/g, "");

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionTab
          fileName="contact.sh"
          title="Get In Touch"
          subtitle="Have an opportunity, a project, or just want to say hi? My inbox is open."
        />

        <ContactForm />

        <p className="contact-alt-label">Or reach me directly:</p>

        <div ref={revealRef} className="reveal contact-grid">
          <a className="contact-card" href={`mailto:${personal.email}`}>
            <span className="contact-icon">
              <FiMail size={20} />
            </span>
            <div>
              <h3>Email</h3>
              <p>{personal.email}</p>
            </div>
          </a>

          <a className="contact-card" href={`tel:${personal.phone.replace(/\s/g, "")}`}>
            <span className="contact-icon">
              <FiPhone size={20} />
            </span>
            <div>
              <h3>Phone</h3>
              <p>{personal.phone}</p>
            </div>
          </a>

          <a
            className="contact-card"
            href={`https://wa.me/${whatsappDigits}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="contact-icon">
              <FiMessageCircle size={20} />
            </span>
            <div>
              <h3>WhatsApp</h3>
              <p>{personal.whatsapp}</p>
            </div>
          </a>
        </div>

        <div className="contact-socials">
          <span>Or find me on:</span>
          <ul>
            {socialLinks.map(({ name, url, icon: Icon }) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name}>
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
