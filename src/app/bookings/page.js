"use client";

import { useEffect, useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaBed,
  FaRegCalendarCheck,
} from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import useAuth from "../../hooks/useAuth"; 

export default function Bookings() {
  useAuth();

  const [bookings, setBookings] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "",
    check_in: "",
    check_out: "",
    rooms: 1,
  });

  // جلب البيانات
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    fetch("http://localhost:8000/api/bookings", {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => setBookings(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  // تحديث بيانات الفورم
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // إرسال البيانات للـ API
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must log in first!");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newBooking = await response.json();
        alert("Booking created successfully!");
        setBookings([...bookings, newBooking]); // إضافة الحجز الجديد للـ state
        setFormData({
          name: "",
          email: "",
          phone: "",
          destination: "",
          check_in: "",
          check_out: "",
          rooms: 1,
        });
      } else {
        const errorData = await response.json();
        alert("Error: " + (errorData.message || "Something went wrong"));
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error creating booking");
    }
  };

  return (
    <>
      <section className="relative w-full min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="relative w-full h-[550px]">
          <Navbar />
          <img
            src="/BOO.jpg"
            alt="Bookings Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>

          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="absolute bottom-[-200px] left-1/2 transform -translate-x-1/2 w-[95%] md:w-[80%] z-20"
          >
            <div className="p-[2px] rounded-2xl bg-gradient-to-r from-blue-500 to-gray-400 shadow-2xl">
              <div className="backdrop-blur-md bg-white/95 rounded-2xl p-10 grid grid-cols-1 md:grid-cols-4 gap-6">
                
                {/* Full Name */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">Full Name</label>
                  <div className="flex items-center border-2 rounded-xl p-3 gap-3 shadow-md bg-white hover:shadow-2xl transition">
                    <FaUser className="text-blue-600 text-xl animate-bounce" />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">Email</label>
                  <div className="flex items-center border-2 rounded-xl p-3 gap-3 shadow-md bg-white hover:shadow-2xl transition">
                    <FaEnvelope className="text-blue-600 text-xl animate-bounce" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">Phone</label>
                  <div className="flex items-center border-2 rounded-xl p-3 gap-3 shadow-md bg-white hover:shadow-2xl transition">
                    <FaPhone className="text-blue-600 text-xl animate-bounce" />
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Destination */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">Destination</label>
                  <div className="flex items-center border-2 rounded-xl p-3 gap-3 shadow-md bg-white hover:shadow-2xl transition">
                    <FaMapMarkerAlt className="text-blue-600 text-xl animate-bounce" />
                    <input
                      type="text"
                      name="destination"
                      value={formData.destination}
                      onChange={handleChange}
                      placeholder="Enter destination"
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Check In */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">Check In</label>
                  <div className="flex items-center border-2 rounded-xl p-3 gap-3 shadow-md bg-white hover:shadow-2xl transition">
                    <FaCalendarAlt className="text-blue-600 text-xl animate-bounce" />
                    <input
                      type="date"
                      name="check_in"
                      value={formData.check_in}
                      onChange={handleChange}
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Check Out */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">Check Out</label>
                  <div className="flex items-center border-2 rounded-xl p-3 gap-3 shadow-md bg-white hover:shadow-2xl transition">
                    <FaRegCalendarCheck className="text-blue-600 text-xl animate-bounce" />
                    <input
                      type="date"
                      name="check_out"
                      value={formData.check_out}
                      onChange={handleChange}
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Rooms */}
                <div className="flex flex-col">
                  <label className="text-black font-bold mb-2">Rooms</label>
                  <div className="flex items-center border-2 rounded-xl p-3 gap-3 shadow-md bg-white hover:shadow-2xl transition">
                    <FaBed className="text-blue-600 text-xl animate-bounce" />
                    <input
                      type="number"
                      name="rooms"
                      value={formData.rooms}
                      onChange={handleChange}
                      placeholder="No. of Rooms"
                      className="flex-1 outline-none text-lg font-bold text-black bg-transparent"
                      required
                    />
                  </div>
                </div>

                {/* Book Button */}
                <div className="flex items-end">
                  <button
                    type="submit"
                    className="w-full bg-blue-600 text-white px-6 py-4 rounded-xl text-lg font-extrabold hover:bg-blue-700 shadow-lg transition"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Bookings from API */}
        <div className="pt-72 p-10">
          <h3 className="text-2xl font-bold mb-6 text-center text-black">
            Latest Bookings
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {bookings.length > 0 ? (
              bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="bg-white shadow-md rounded-lg p-6 hover:shadow-xl transition"
                >
                  <h4 className="text-xl font-bold mb-2 text-black">
                    Booking #{booking.id}
                  </h4>
                  <p className="text-gray-700">User ID: {booking.user_id}</p>
                  <p className="text-gray-700">
                    Service Type: {booking.service_type}
                  </p>
                  <p className="text-gray-700">
                    Destination: {booking.destination}
                  </p>
                  <p className="text-gray-700">
                    Date: {booking.booking_date}
                  </p>
                  <p className="text-gray-700">Status: {booking.status}</p>
                  <p className="text-blue-600 font-semibold">
                    Total Price: ${booking.total_price}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-center text-gray-600 col-span-3">
                No bookings found.
              </p>
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}


