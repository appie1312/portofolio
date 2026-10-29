import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const navigationItems = [
    { label: "Home", to: "/", end: true },
    { label: "Over mij", to: "/over-mij" },
    { label: "Projecten", to: "/projecten" },
];

const contactItems = [
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/abdulkadir-abdalla-791a25366/",
        icon: "bi-linkedin",
        external: true,
    },
    {
        label: "E-mail",
        href: "mailto:abdulkadirabdalla1312@gmail.com",
        icon: "bi-envelope",
    },
];

export default function Navbar({ introActive = false }) {
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const closeMenu = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", closeMenu);
        return () => window.removeEventListener("keydown", closeMenu);
    }, []);

    return (
        <header className={`site-header${introActive ? " intro-hidden" : ""}`}>
            <nav className="navbar navbar-expand-lg" aria-label="Hoofdnavigatie">
                <div className="container site-nav">
                <NavLink to="/" className="navbar-brand site-logo" aria-label="Ga naar de homepage">
                    PORTFOLIO
                </NavLink>

                <button
                    className={`navbar-toggler menu-toggle${menuOpen ? " is-open" : ""}`}
                    type="button"
                    aria-controls="mainNavigation"
                    aria-expanded={menuOpen}
                    aria-label={menuOpen ? "Sluit navigatiemenu" : "Open navigatiemenu"}
                    onClick={() => setMenuOpen((isOpen) => !isOpen)}
                >
                    <i className={`bi ${menuOpen ? "bi-x-lg" : "bi-list"}`} aria-hidden="true"></i>
                </button>

                <div className={`collapse navbar-collapse nav-panel${menuOpen ? " show is-open" : ""}`} id="mainNavigation">
                    <ul className="navbar-nav site-nav-links">
                        {navigationItems.map((item) => (
                            <li className="nav-item" key={item.to}>
                                <NavLink
                                    to={item.to}
                                    end={item.end}
                                    className={({ isActive }) => `nav-link site-nav-link${isActive ? " active" : ""}`}
                                    onClick={() => setMenuOpen(false)}
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    <div className="dropdown contact-dropdown desktop-contact-dropdown">
                        <button
                            className="btn nav-contact dropdown-toggle"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Contact
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end contact-menu">
                            {contactItems.map((item) => (
                                <li key={item.href}>
                                    <a
                                        className="dropdown-item"
                                        href={item.href}
                                        target={item.external ? "_blank" : undefined}
                                        rel={item.external ? "noreferrer" : undefined}
                                    >
                                        <i className={`bi ${item.icon}`} aria-hidden="true"></i>
                                        {item.label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="contact-links mobile-contact-links" aria-label="Contact opties">
                        {contactItems.map((item) => (
                            <a
                                key={item.href}
                                className="nav-contact"
                                href={item.href}
                                target={item.external ? "_blank" : undefined}
                                rel={item.external ? "noreferrer" : undefined}
                                onClick={() => setMenuOpen(false)}
                            >
                                <i className={`bi ${item.icon}`} aria-hidden="true"></i>
                                <span>{item.label}</span>
                            </a>
                        ))}
                    </div>
                </div>
                </div>
            </nav>
        </header>
    );
}
