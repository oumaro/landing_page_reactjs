import "./Navbar.css";


function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <h2 className="logo">Best Product Ever</h2>
        <ul className="nav-links">
          <li><a href="#features" className="text-gray-600 hover:text-gray-900">
  Features
</a></li>
          <li>Pricing</li>
          <li><button className="nav-btn">Shop Now</button></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
