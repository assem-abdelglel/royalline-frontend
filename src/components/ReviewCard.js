"use client";

import { useEffect, useState } from "react";

export default function ReviewCard({ activityId = null, transferId = null, bookingId = null }) {
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitOk, setSubmitOk] = useState("");
  const [loading, setLoading] = useState(false);

  // تحديد نوع الخدمة و id
  const serviceType = activityId ? "Activity" : transferId ? "Transfer" : "Booking";
  const serviceId = activityId || transferId || bookingId;

  // جلب الريفيوز الخاصة بالخدمة (Activity / Transfer / Booking)
  useEffect(() => {
    if (!serviceId) return;

    setLoading(true);
    fetch(`http://localhost:8000/api/reviews?service_type=${serviceType}&service_id=${serviceId}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
        Accept: "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setReviews(Array.isArray(data) ? data : data.reviews || data.data || []);
      })
      .catch((err) => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, [serviceId, serviceType]);

  // إضافة Review
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");
    setSubmitOk("");

    const token = localStorage.getItem("token");
    if (!token) {
      setSubmitError("You must be logged in to submit a review.");
      return;
    }

    if (!serviceId) {
      setSubmitError("Missing service id (activity / transfer / booking).");
      return;
    }

    try {
      const res = await fetch("http://localhost:8000/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
        body: JSON.stringify({
          service_type: serviceType,
          service_id: serviceId,
          rating,
          comment,
        }),
      });

      const result = await res.json();

      if (!res.ok) {
        const msg =
          result?.message ||
          (result?.errors && Object.values(result.errors).flat().join(" ")) ||
          "Error submitting review";
        setSubmitError(msg);
        return;
      }

      // ضيف الريفيو الجديد
      setReviews([...(reviews || []), result.review || result]);
      setSubmitOk("Review submitted successfully!");
      setComment("");
      setRating(5);
    } catch (error) {
      console.error(error);
      setSubmitError("Network error while submitting review.");
    }
  };

  const displayedReviews = showAll ? reviews : (reviews || []).slice(0, 3);

  return (
    <section className="max-w-3xl mx-auto mt-16 p-6 bg-gray-100 rounded-xl shadow-lg">
      <h3 className="text-2xl font-bold text-center mb-6 text-black">Reviews</h3>

      {/* حالة التحميل */}
      {loading && <p className="text-center text-gray-500">Loading reviews...</p>}

      {/* عرض الريفيوهات */}
      <div className="space-y-4 mb-8">
        {displayedReviews.length > 0 ? (
          displayedReviews.map((review) => (
            <div key={review.id} className="p-4 bg-white rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-1">
                <p className="font-bold text-yellow-600">⭐ {review.rating}</p>
                {review.user?.name && (
                  <p className="text-sm text-gray-600">by {review.user.name}</p>
                )}
              </div>
              <p className="text-gray-800">{review.comment}</p>
            </div>
          ))
        ) : (
          !loading && <p className="text-gray-600 text-center">No reviews yet.</p>
        )}
      </div>

      {/* زر Show All / Show Less */}
      {(reviews || []).length > 3 && (
        <div className="text-center mb-6">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
          >
            {showAll ? "Show Less" : "Show All Reviews"}
          </button>
        </div>
      )}

      {/* رسائل النجاح/الخطأ */}
      {submitOk && <p className="text-green-600 text-center mb-3">{submitOk}</p>}
      {submitError && <p className="text-red-600 text-center mb-3">{submitError}</p>}

      {/* فورم إضافة Review */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full p-3 border rounded-lg"
        >
          <option value="5">⭐⭐⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="2">⭐⭐</option>
          <option value="1">⭐</option>
        </select>

        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Write your review..."
          className="w-full p-3 border rounded-lg"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition"
        >
          Submit Review
        </button>
      </form>
    </section>
  );
}



