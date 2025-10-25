import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Title & Description */}
        <h2 className="text-2xl font-bold text-white mb-3">E-Books Online</h2>
        <p className="max-w-2xl mx-auto text-gray-400 mb-6">
          Discover, learn, and grow with thousands of free and premium e-books.
          Access your reading resources anytime, anywhere — all in one place.
        </p>

        {/* Navigation Links */}
        <nav className="mb-6">
          <a href="/" className="mx-3 text-gray-400 hover:text-white transition">
            Home
          </a>
          <a href="#" className="mx-3 text-gray-400 hover:text-white transition">
            Library
          </a>
          <a href="#" className="mx-3 text-gray-400 hover:text-white transition">
            Categories
          </a>
          <a href="#" className="mx-3 text-gray-400 hover:text-white transition">
            Contact
          </a>
        </nav>

        {/* Social Icons */}
        <div className="flex justify-center space-x-5 mb-6">
          <a href="#" className="hover:opacity-80 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
              alt="Facebook"
              className="w-6 h-6"
            />
          </a>
          <a href="#" className="hover:opacity-80 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733558.png"
              alt="Twitter"
              className="w-6 h-6"
            />
          </a>
          <a href="#" className="hover:opacity-80 transition">
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
              alt="Instagram"
              className="w-6 h-6"
            />
          </a>
        </div>

        {/* Copyright */}
        <p className="text-sm text-gray-500">
          © 2025 <span className="text-white">E-Books Online</span>. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
