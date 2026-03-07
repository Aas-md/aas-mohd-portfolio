import { useState } from "react";

function Navbar() {

    const [open, setOpen] = useState(false);

    const closeMenu = () => setOpen(false);

    return (

        <nav className="navbar">

            <div className="nav-container">

                <div className="logo">Aas Mohammad</div>

                <div
                    className={`hamburger ${open ? "active" : ""}`}
                    onClick={() => setOpen(!open)}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </div>

                <ul className={`nav-links ${open ? "show" : ""}`}>

                    <li><a href="#home" onClick={closeMenu}>Home</a></li>
                    <li><a href="#about" onClick={closeMenu}>About</a></li>
                    <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
                    <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
                    <li><a href="#contact" onClick={closeMenu}>Contact</a></li>

                </ul>

            </div>

        </nav>

    );

}

export default Navbar;