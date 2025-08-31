import { NavLink } from "react-router-dom";

// making navigation here for home page and movies using react-router-dom
// using navlinks except of simple link here for making it styled
const NavBar = () => {
  return (
    <nav className="bg-gray-200 p-4 shadow-md">
      <ul className="flex space-x-4 container mx-auto px-4">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive
                ? "font-bold text-blue-700 underline"
                : "text-gray-700 hover:text-blue-500"
            }
          >
            Home
          </NavLink> 
        </li>
        <li>
          <NavLink
            to="/movies"
            className={({ isActive }) =>
              isActive
                ? "font-bold text-blue-700 underline"
                : "text-gray-700 hover:text-blue-500"
            }
          >
            Movies
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};


export default NavBar;