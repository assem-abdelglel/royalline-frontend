"use client";

import { use, useEffect, useState } from "react";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import ReviewCard from "../../../components/ReviewCard";

export default function ActivityDetails({ params }) {
  // استخدام React.use() عشان نفك params
  const { id } = use(params);

  const [activity, setActivity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:8000/api/activities/${id}`)
      .then((res) => res.json())
      .then((data) => setActivity(data))
      .catch((err) => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto p-10 min-h-[60vh]">
        {loading && <p className="text-center mt-20 text-lg">Loading...</p>}
        {!loading && !activity && (
          <p className="text-center mt-20 text-lg text-red-600">Not found.</p>
        )}

        {activity && (
          <>
            <img
              src={"/simone.jpg"}
              alt={activity.name}
              className="w-full h-80 object-cover rounded-2xl mb-6"
            />
            <h1 className="text-3xl font-bold mb-4">{activity.name}</h1>
            <p className="text-gray-700 text-lg mb-3">{activity.description}</p>
            {activity.location && (
              <p className="text-gray-800 font-semibold">
                Location: {activity.location}
              </p>
            )}
            {activity.duration && (
              <p className="text-gray-800 font-semibold">
                Duration: {activity.duration}
              </p>
            )}
            <p className="text-blue-700 font-bold text-xl mt-4">
              Price: ${activity.price}
            </p>

            {/* Reviews مرتبطة بالـ Activity */}
            <div className="mt-10">
              <ReviewCard activityId={id} />
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
}



