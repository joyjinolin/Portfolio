import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-blue shadow z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-white">Portfolio</h1>

        <div className="space-x-6 text-white">
          <NavLink to="/" className="hover:text-pink-600">Home</NavLink>
          <NavLink to="/about" className="hover:text-pink-600">About</NavLink>
          <NavLink to="/projects" className="hover:text-pink-600">Projects</NavLink>
          <NavLink to="/contact" className="hover:text-pink-600">Contact</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
