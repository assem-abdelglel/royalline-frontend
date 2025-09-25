"use client";

import { useEffect, useState } from "react";
import { FaStar, FaUser, FaCalendarAlt } from "react-icons/fa";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import useAuth from "../../hooks/useAuth"; // ✅ الحماية

export default function Reviews() {
  useAuth(); // ✅ ممنوع فتح الصفحة من غير Login

  const [reviews, setReviews] = useState([]);
  const [newReview, setNewReview] = useState({ comment: "", rating: 5 });
  const [loading, setLoading] = useState(false);

  // جلب الريفيوهات
  useEffect(() => {
    fetch("http://localhost:8000/api/reviews")
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  // إرسال ريفيو جديد
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    if (!token) {
      alert("You must log in first!");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: JSON.stringify(newReview),
      });

      if (res.ok) {
        const created = await res.json();
        setReviews([created, ...reviews]); // ✅ ضيف الريفيو الجديد في أول القائمة
        setNewReview({ comment: "", rating: 5 });
        alert("Review added successfully!");
      } else {
        const errorData = await res.json();
        alert(errorData.message || "Error submitting review");
      }
    } catch (err) {
      console.error(err);
      alert("Server error while adding review");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-gray-50 py-20 px-10">
        <h2 className="text-4xl font-extrabold text-center text-blue-800 mb-12">
          Customer Reviews
        </h2>

        {/* عرض الريفيوهات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white shadow-lg rounded-2xl p-6 hover:scale-105 transition"
            >
              <div className="flex items-center mb-4">
                <FaUser className="text-blue-600 text-2xl mr-3" />
                <h4 className="font-bold text-lg">{review.user_name}</h4>
              </div>
              <p className="text-gray-700 mb-4">{review.comment}</p>
              <div className="flex items-center justify-between">
                <div className="flex text-yellow-500">
                  {[...Array(review.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}
                </div>
                <div className="flex items-center text-gray-500 text-sm">
                  <FaCalendarAlt className="mr-2" />
                  {new Date(review.created_at).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* فورم إضافة ريفيو */}
        <div className="mt-16 max-w-xl mx-auto bg-white shadow-xl rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6 text-center text-black">
            Add Your Review
          </h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Comment */}
            <textarea
              name="comment"
              value={newReview.comment}
              onChange={(e) =>
                setNewReview({ ...newReview, comment: e.target.value })
              }
              placeholder="Write your review..."
              className="w-full border-2 rounded-lg p-4 text-lg outline-none focus:ring-2 focus:ring-blue-400"
              required
            />

            {/* Rating */}
            <div className="flex items-center gap-4">
              <label className="text-lg font-semibold text-gray-700">
                Rating:
              </label>
              <select
                value={newReview.rating}
                onChange={(e) =>
                  setNewReview({ ...newReview, rating: parseInt(e.target.value) })
                }
                className="p-2 border-2 rounded-lg text-lg font-medium"
              >
                {[1, 2, 3, 4, 5].map((num) => (
                  <option key={num} value={num}>
                    {num} Star{num > 1 && "s"}
                  </option>
                ))}
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold text-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
}

