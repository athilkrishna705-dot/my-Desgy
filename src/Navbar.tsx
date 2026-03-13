import { useState } from "react";
import { Menu, X } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-gray-100 border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-semibold">
          Desgy <span className="font-normal">Solutions</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 text-gray-700 font-medium">
          <li className="hover:text-black cursor-pointer">About Us</li>
          <li className="hover:text-black cursor-pointer">Services</li>
          <li className="hover:text-black cursor-pointer">FAQ</li>
          <li className="hover:text-black cursor-pointer">Blog</li>
          <li className="hover:text-black cursor-pointer">Testimonial</li>
        </ul>

        {/* Contact Button */}
        <button className="hidden md:block text-black border border-gray-400 px-6 py-2 rounded-full hover:bg-black hover:text-white transition">
          Contact Us
        </button>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gray-100 px-6 pb-4">
          <ul className="flex flex-col gap-4 text-gray-700 font-medium">
            <li>About Us</li>
            <li>Services</li>
            <li>FAQ</li>
            <li>Blog</li>
            <li>Testimonial</li>
            <button className="border border-gray-400 px-6 py-2 rounded-full w-fit">
              Contact Us
            </button>
          </ul>
        </div>
      )}
    </nav>
  );
}
export default Navbar;