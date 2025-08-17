import { useState } from "react";
import { ChevronDown, LogIn, Menu, X } from "lucide-react";
import { assets } from "../assets/assets";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="flex items-center justify-between px-6 md:px-16 py-5 shadow-sm bg-white">
      {/* Logo */}
      <div className="flex items-center space-x-3">
        <img
          src={assets.logo}
          alt="LeadCRM"
          className="h-12 md:h-14"
        />
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center space-x-12 text-lg font-semibold text-gray-800">
        <li className="flex items-center hover:text-sky-600 cursor-pointer">
          Product <ChevronDown className="ml-1 w-5 h-5" />
        </li>
        <li className="hover:text-sky-600 cursor-pointer">Pricing</li>
        <li className="flex items-center hover:text-sky-600 cursor-pointer">
          Resources <ChevronDown className="ml-1 w-5 h-5" />
        </li>
        <li className="flex items-center hover:text-sky-600 cursor-pointer">
          Company <ChevronDown className="ml-1 w-5 h-5" />
        </li>
      </ul>

      {/* Desktop Buttons */}
      <div className="hidden md:flex items-center space-x-6">
        <button className="px-6 py-2 rounded-xl bg-sky-900 text-white text-lg font-semibold hover:bg-sky-800 transition">
          Get your free account
        </button>
        <button className="px-6 py-2 rounded-xl border-2 border-sky-900 text-sky-900 text-lg font-semibold hover:bg-sky-50 transition flex items-center space-x-2">
          <LogIn className="w-5 h-5" />
          <span>Login</span>
        </button>
      </div>

      {/* Mobile Hamburger */}
      <div className="md:hidden">
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-md z-50 md:hidden">
          <ul className="flex flex-col items-start p-6 space-y-6 text-lg font-semibold text-gray-800">
            <li className="flex items-center hover:text-sky-600 cursor-pointer">
              Product <ChevronDown className="ml-1 w-5 h-5" />
            </li>
            <li className="hover:text-sky-600 cursor-pointer">Pricing</li>
            <li className="flex items-center hover:text-sky-600 cursor-pointer">
              Resources <ChevronDown className="ml-1 w-5 h-5" />
            </li>
            <li className="flex items-center hover:text-sky-600 cursor-pointer">
              Company <ChevronDown className="ml-1 w-5 h-5" />
            </li>
          </ul>
          <div className="flex flex-col gap-4 px-6 py-4">
            <button className="px-6 py-2 rounded-xl bg-sky-900 text-white text-lg font-semibold hover:bg-sky-800 transition">
              Get your free account
            </button>
            <button className="px-6 py-2 rounded-xl border-2 border-sky-900 text-sky-900 text-lg font-semibold hover:bg-sky-50 transition flex items-center justify-center space-x-2">
              <LogIn className="w-5 h-5" />
              <span>Login</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
