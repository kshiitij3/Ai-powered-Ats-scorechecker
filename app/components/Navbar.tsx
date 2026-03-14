import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="navbar flex items-center justify-between px-8 py-4 backdrop-blur-md bg-white/70 shadow-sm rounded-full max-w-[1200px] mx-auto mt-4">

      
      <Link to="/" className="flex items-center gap-2">
        <p className="text-3xl font-bold text-gradient tracking-wide">
          ResuNova
        </p>
      </Link>

     
      <div className="flex items-center gap-4">
        <Link
          to="/upload"
          className="primary-button w-fit px-6 py-2 text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
        >
          Upload Resume
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;