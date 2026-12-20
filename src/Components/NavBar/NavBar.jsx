import { Menu, X } from "lucide-react";
import Link from "./Link";
import { useState } from "react";

const navLinks = [
  { id: 1, name: "Home", path: "/" },
  { id: 2, name: "About", path: "/about" },
  { id: 3, name: "Services", path: "/services" },
  { id: 4, name: "Pricing", path: "/pricing" },
  { id: 5, name: "Contact", path: "/contact" },
];

const NavBar = () => {
  const [open, setOpen] = useState(true);
  const links = navLinks.map((route) => (
    <Link key={route.id} route={route}></Link>
  ));
  return (
    <nav className="flex justify-between mx-10">
      <span onClick={() => setOpen(!open)} className="flex">
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"></Menu>
        )}
        <ul
          className={`md:hidden absolute ${open ? "top-8" : "-top-40"} duration-1000 text-black bg-amber-50 rounded-md`}
        >
          {links}
        </ul>
        <h3>My Navbar</h3>
      </span>
      <ul className="md:flex hidden">{links}</ul>
      <button>Sign In</button>
    </nav>
  );
};

export default NavBar;
