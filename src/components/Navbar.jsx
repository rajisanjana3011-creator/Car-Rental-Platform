import { Link } from "react-router-dom";
import { FaCarSide } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="bg-black/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        <Link
          to="/"
          className="flex items-center gap-2 text-2xl font-bold text-yellow-400"
        >
          <FaCarSide />
          RentRide
        </Link>

        <div className="flex gap-6 text-gray-300 font-medium">
          <Link
            to="/"
            className="hover:text-yellow-400 transition duration-300"
          >
            Home
          </Link>

          <Link
            to="/cars"
            className="hover:text-yellow-400 transition duration-300"
          >
            Cars
          </Link>

          <Link
            to="/about"
            className="hover:text-yellow-400 transition duration-300"
          >
            About
          </Link>

          <Link
            to="/contact"
            className="hover:text-yellow-400 transition duration-300"
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;