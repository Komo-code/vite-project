import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* LOGO + NAME */}
          <div className="flex items-center space-x-2">
            <img
              src="/logo.png"
              alt="Fariji DT Sacco"
              className="h-10 w-10"
            />
            <span className="text-xl font-bold text-gray-900">
              Fariji DT Sacco
            </span>
          </div>

          {/* NAV LINKS */}
          <ul className="hidden md:flex items-center space-x-8 text-gray-700 font-medium">
            <li>
              <Link to="/" className="text-green-600">
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-green-600">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/services" className="hover:text-green-600">
                Products & Services
              </Link>
            </li>
            <li>
              <Link to="/downloads" className="hover:text-green-600">
                Downloads
              </Link>
            </li>
            <li>
              <Link to="/news" className="hover:text-green-600">
                News Center
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-green-600">
                Contact
              </Link>
            </li>
          </ul>

          {/* CTA BUTTON */}
          <div className="hidden md:block">
            <Link
              to="/portal"
              className="bg-green-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-green-700 transition"
            >
              Member Portal
            </Link>
          </div>

          {/* MOBILE MENU ICON (future) */}
          <div className="md:hidden">
            <button className="text-gray-700">
              ☰
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
