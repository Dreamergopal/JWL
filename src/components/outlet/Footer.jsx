import React from "react";
import { Link } from "react-router-dom";

const colors = {
  electricBlue: "#1E90FF",
  deepNeonBlue: "#0A3D91",
  flashYellow: "#FFD300",
  charcoalGray: "#1A1A1A",
  softGradientNeutral: "#2E2E2E",
  textWhite: "#FFFFFF",
  textLightGray: "#A0A0A0",
};

const Footer = () => {
  return (
    <footer className="py-12 px-6" style={{ background: colors.charcoalGray }}>
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 text-left pb-8">
          {/* Brand */}
          <div className="flex flex-col items-start space-y-4">
            <div className="flex items-center space-x-2">
              <img
                src="/logo.png"
                alt="JetWeb Labs Logo"
                className="rounded-lg w-20 h-20  "
              />
              <span className="text-2xl font-bold text-[#1E90FF]">
                JetWeb Labs
              </span>
            </div>
            <p className="text-sm font-bold text-[#A0A0A0]" >
              Pioneering the next wave of technological innovation.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 pl-10 text-[#FFD300]">
              Quick Links
            </h3>
            <ul className="space-y-2 text-sm pl-14 text-[#A0A0A0]">
              <li>
                <Link
                  to="/about"
                  className="hover:text-[#1E90FF] transition-colors duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="hover:text-[#1E90FF] transition-colors duration-300"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/careers"
                  className="hover:text-[#1E90FF] transition-colors duration-300"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="hover:text-[#1E90FF]  transition-colors duration-300"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 pl-8 text-[#FFD300]">Connect</h3>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/linkedin.png" alt="LinkedIn" className="w-6 h-6" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/instagram.png" alt="Instagram" className="w-6 h-6" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/github.png" alt="GitHub" className="w-6 h-6" />
              </a>
              <a href="https://x.com" target="_blank" rel="noopener noreferrer">
                <img src="/twitter.png" alt="Twitter" className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4 text-[#FFD300]">Subscribe</h3>
            <p className="text-sm mb-4" style={{ color: colors.textLightGray }}>
              Get the latest updates and news from JetWeb Labs.
            </p>
            <div className="flex rounded-full overflow-hidden shadow-lg">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-4 py-3 bg-white text-gray-800 focus:outline-none"
              />
              <button
                type="button"
                className="font-bold py-3 px-6 transition duration-300  bg-gradient-to-br from-[#1E90FF] to-[#0A3D91] text-[#E0E0E0] hover:text-[#FFD300]"
              >
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        <div
          className="border-t pt-8 text-center text-xs mt-8"
          style={{
            borderColor: colors.deepNeonBlue,
            color: colors.textLightGray,
          }}
        >
          <p>&copy; 2025 JetWeb Labs PVT LTD. All Rights Reserved.</p>
          <p className="mt-2">
            <Link
              to="/privacy"
              className="hover:text-electricBlue transition-colors duration-300"
            >
              Privacy Policy
            </Link>{" "}
            |{" "}
            <Link
              to="/terms"
              className="hover:text-electricBlue transition-colors duration-300"
            >
              Terms of Use
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
