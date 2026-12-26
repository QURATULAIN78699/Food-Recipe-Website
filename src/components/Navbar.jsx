import { Link } from "react-router-dom";
function Navbar() {
    return (
        <nav className="navbar">
            <ul>
                <li><img src="/logo.jpeg" alt="Food recipes logo" className="logo" /></li>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/favorites">Favorites</Link></li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </nav>
    );
}
export default Navbar;