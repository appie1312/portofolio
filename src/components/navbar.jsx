import { useEffect, useRef, useState } from "react";
import { NavLink } from "react-router-dom";
import { shouldHideNavbar } from "../utils/navbarVisibility.js";

const navigationItems = [
    { label: "Home", to: "/", end: true },
    { label: "Over mij", to: "/over-mij" },
    { label: "Projecten", to: "/projecten" },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isHidden, setIsHidden] = useState(false);
    const lastScrollY = useRef(0);

    useEffect(() => {
        const closeMenu = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("keydown", closeMenu);
        return () => window.removeEventListener("keydown", closeMenu);
    }, []);

    useEffect(() => {
        lastScrollY.current = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            const nextVisibility = shouldHideNavbar(currentScrollY, lastScrollY.current, menuOpen);
            if (nextVisibility !== null) setIsHidden(nextVisibility);

            lastScrollY.current = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [menuOpen]);

    return (
        <header className={`site-header${isHidden ? " is-hidden" : ""}`}>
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

                    <div className="dropdown contact-dropdown">
                        <button
                            className="btn nav-contact dropdown-toggle"
                            type="button"
                            data-bs-toggle="dropdown"
                            aria-expanded="false"
                        >
                            Contact
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end contact-menu">
                            <li>
                                <a className="dropdown-item" href="mailto:abdulkadirabdalla1312@gmail.com">
                                    <i className="bi bi-envelope" aria-hidden="true"></i>
                                    E-mail
                                </a>
                            </li>
                            <li>
                                <a className="dropdown-item" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/abdulkadir-abdalla-791a25366/">
                                    <i className="bi bi-linkedin" aria-hidden="true"></i>
                                    LinkedIn
                                </a>
                            </li>
                            <li>
                                <a className="dropdown-item" target="_blank" rel="noreferrer" href="https://github.com/appie1312">
                                    <i className="bi bi-github" aria-hidden="true"></i>
                                    GitHub
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                </div>
            </nav>
        </header>
    );
}
