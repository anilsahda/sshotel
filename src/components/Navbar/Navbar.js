import{ useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
    const [click, setClick] = useState(false);
    const handleClick = () => setClick(!click);

    return (
        <>
            <nav className="navbar">
                <div className="nav-container">
                    <NavLink exact to="/" className="nav-logo">SS Hotels</NavLink>
                    <ul className={click ? "nav-menu active" : "nav-menu"}>
                        <li className="nav-item">
                            <NavLink exact to="/" className="nav-links">Home</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink exact to="/about" className="nav-links">About</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink exact to="/rooms" className="nav-links">Rooms</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink exact to="/contact" className="nav-links">Contact Us</NavLink>
                        </li>
                        <li className="nav-item2">
                            <NavLink exact to="/login" className="nav-links login-and-signup-btn login-btn">Log In</NavLink>
                        </li>
                        <li className="nav-item2">
                            <NavLink exact to="/signup" className="nav-links login-and-signup-btn signup-btn">Sign Up</NavLink>
                        </li>
                        <li className="nav-item2">
                            <NavLink exact to="/mybookings" className="nav-links login-and-signup-btn bookings-btn">Bookings</NavLink>
                        </li>
                        <li className="nav-item2">
                            <NavLink exact to="/signup" className="nav-links login-and-signup-btn logout-btn">Log Out</NavLink>
                        </li>
                    </ul>
                    <div className="nav-icon" onClick={handleClick}>
                        <i className={click ? "fas fa-times" : "fas fa-bars"}></i>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;