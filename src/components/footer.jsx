import { Link } from "react-router-dom";

const quickLinks = [
    { label: "Home", to: "/" },
    { label: "Over mij", to: "/over-mij" },
    { label: "Projecten", to: "/projecten" },
    { label: "Privacy", to: "/privacy" },
];

const socialLinks = [
    { label: "GitHub", href: "https://github.com/appie1312", icon: "bi-github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/abdulkadir-abdalla-791a25366/", icon: "bi-linkedin" },
    { label: "E-mail", href: "mailto:abdulkadirabdalla1312@gmail.com", icon: "bi-envelope" },
];

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="footer-content">
                <p className="footer-copyright mb-0">© {currentYear} Abdulkadir</p>

                <nav aria-label="Snelle links">
                    <ul className="footer-links mb-0">
                        {quickLinks.map((link) => (
                            <li key={link.to}>
                                <Link to={link.to}>{link.label}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <ul className="footer-socials mb-0" aria-label="Sociale media en contact">
                    {socialLinks.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                target={link.href.startsWith("http") ? "_blank" : undefined}
                                rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                                aria-label={link.label}
                                title={link.label}
                            >
                                <i className={`bi ${link.icon}`} aria-hidden="true"></i>
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}
