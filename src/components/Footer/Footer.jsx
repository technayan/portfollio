import personal from "../../data/personal.js";
import socialLinks from "../../data/social.js";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-brand">
          <span className="navbar-logo-bracket">&lt;</span>
          Nayan
          <span className="navbar-logo-bracket">/&gt;</span>
        </p>

        <ul className="footer-socials">
          {socialLinks.map(({ name, url, icon: Icon }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
              >
                <Icon size={17} />
              </a>
            </li>
          ))}
        </ul>

        <p className="footer-note">
          © {year} {personal.name}. Built with React.
        </p>
      </div>
    </footer>
  );
}
