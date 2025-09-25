"use client";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Footer from "../components/Footer";
import { FaHotel, FaUmbrellaBeach, FaCar, FaShieldAlt } from "react-icons/fa";

export default function Home() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      {/* Navbar ثابت فوق */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About Us Section */}
      <section className="w-full bg-gray-50 py-20 px-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <img src="/ABO.jpg" alt="About Us" className="rounded-2xl shadow-lg" />
        <div>
          <h2 className="text-4xl font-bold mb-6 text-blue-800">About Us</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            The Royal Line Holidays is the mutual idea of three entrepreneurs
            which was set up in 2018, as it is understood from the name, the aim
            is setting up this company is not local but international. The royal
            line holidays is now a leading travel company which enables
            opportunities for customers and travel agencies. Currently, it has
            two headquarters, one of them is located in Istanbul, Turkey, and
            the other one in Jerusalem, İsrael. The Royal Line holidays offer
            packages, hotels, transfers as well as IT has a clinic which name is
            Royal Wellway clinic, which serves people all plastic surgeries and
            medical treatments.
          </p>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="w-full bg-white py-20 px-10">
        <h2 className="text-4xl font-bold text-center mb-10 text-blue-800">
          What We Offer!!
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div className="p-6 shadow-lg rounded-lg bg-gray-50 hover:scale-105 hover:shadow-2xl transition duration-500">
            <FaHotel className="text-blue-600 text-5xl mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-gray-900">Hotels</h3>
          </div>
          <div className="p-6 shadow-lg rounded-lg bg-gray-50 hover:scale-105 hover:shadow-2xl transition duration-500">
            <FaUmbrellaBeach className="text-pink-600 text-5xl mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-gray-900">Tour Packages</h3>
          </div>
          <div className="p-6 shadow-lg rounded-lg bg-gray-50 hover:scale-105 hover:shadow-2xl transition duration-500">
            <FaCar className="text-green-600 text-5xl mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-gray-900">Car Rental</h3>
          </div>
          <div className="p-6 shadow-lg rounded-lg bg-gray-50 hover:scale-105 hover:shadow-2xl transition duration-500">
            <FaShieldAlt className="text-purple-600 text-5xl mx-auto mb-4 animate-bounce" />
            <h3 className="text-xl font-bold text-gray-900">Insurance</h3>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="w-full bg-gray-100 py-20 px-10">
        <h2 className="text-4xl font-bold text-center mb-10 text-blue-800">
          Why Choose Royal Line Holidays??
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          {[
            {
              title: "Accessibility",
              desc: "Quick and easy search for anyone, anywhere, anytime.",
            },
            {
              title: "Convenient",
              desc: "With a perfectly organized trip, you only need to relax and enjoy.",
            },
            {
              title: "On Budget",
              desc: "Get the best deals with our competitive payment methods.",
            },
            {
              title: "Experienced",
              desc: "Our skillful staff is always ready to give first-hand advice.",
            },
          ].map((why, index) => (
            <div
              key={index}
              className="p-6 bg-white shadow-lg rounded-lg hover:shadow-2xl hover:scale-105 transition"
            >
              <h3 className="text-xl font-bold mb-3 text-black">{why.title}</h3>
              <p className="text-gray-700">{why.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

