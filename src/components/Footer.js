// components/Footer.js
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-20">
      <div className="container mx-auto px-6 md:px-20 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left: Logo & Social */}
        <div className="flex flex-col items-center md:items-start">
          <img src="/logo.jpg" alt="RoyalLineHolidays Logo" className="w-32 mb-4" />
          <div className="flex gap-4 mb-6">
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-blue-600 hover:bg-blue-600 hover:text-white transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-pink-500 hover:bg-pink-500 hover:text-white transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-blue-400 hover:bg-blue-400 hover:text-white transition"
            >
              <FaTwitter />
            </a>
          </div>
          {/* Payment Icons */}
          <div className="flex gap-4">
            <img src="VI.jpg" alt="Visa" className="h-8" />
            <img src="/MC.jpg" alt="MasterCard" className="h-8" />
          </div>
        </div>

        {/* Middle: About */}
        <div className="text-center md:text-left">
          <h4 className="text-lg font-bold mb-4">About Us</h4>
          <p className="text-gray-300">
            RoyalLineHolidays – Your trusted partner for unforgettable trips
            and experiences around the world.
          </p>
        </div>

        {/* Right: Need Help */}
        <div className="text-center md:text-right">
          <h4 className="text-lg font-bold mb-4">Need Help?</h4>
          <p className="text-gray-300">Phone: +971 55 344 0168</p>
          <p className="text-gray-300">Phone: +972 58 760 9885</p>
          <p className="text-gray-300">Email: info@royallineholidays.com</p>
          <p className="text-gray-300">Working Hours: 9am - 9pm</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center text-gray-400 mt-10 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} RoyalLineHolidays. All rights reserved.
      </div>
    </footer>
  );
}
