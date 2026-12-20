import { Menu } from "lucide-react";
import Link from "./Link";

const navLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Pricing", path: "/pricing" },
  { id: 5, name: "Contact", path: "/contact" },
];

const NavBar = () => {
  return (
    <nav className="flex justify-between mx-10">
      <Menu />
      <h3>My Navbar</h3>
      <ul className="flex">
        {navLinks.map((route) => (
          <Link key={route.id} route={route}></Link>
        ))}
      </ul>
      {/* <ul className="flex">
        {navLinks.map((route) => (
          <li className="mr-10">
            <a href={route.path}>{route.name}</a>
          </li>
        ))}
      </ul> */}
      <button>Sign In</button>
    </nav>
  );
};

export default NavBar;
