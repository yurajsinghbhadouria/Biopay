import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-logo">Biopay</div>
      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/Dashboard">Dashboard</a></li>
        <li><a href="/register">Register</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
      <button className="navbar-cta">Join the waitlist</button>
    </nav>
  );
};

export default Navbar;