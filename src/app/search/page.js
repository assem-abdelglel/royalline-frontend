"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query");
  const [results, setResults] = useState({ activities: [], transfers: [], bookings: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (query) {
      fetch(`http://localhost:8000/api/search?query=${encodeURIComponent(query)}`)
        .then((res) => res.json())
        .then((data) => {
          setResults(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error:", err);
          setLoading(false);
        });
    }
  }, [query]);

  return (
    <>
      <Navbar />
      <div className="pt-32 px-10 min-h-screen bg-gray-50">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-black">
          Search Results for: <span className="text-blue-600">"{query}"</span>
        </h2>

        {loading ? (
          <p className="text-center text-gray-600">Searching...</p>
        ) : (
          <div className="space-y-16">
            
            {/* Activities */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-black">Activities</h3>
              {results.activities.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                  {results.activities.map((a) => (
                    <div key={a.id} className="bg-white p-6 shadow-md rounded-xl">
                      <h4 className="text-xl font-bold text-black">{a.name}</h4>
                      <p className="text-gray-700">{a.description}</p>
                      <p className="text-blue-600 font-bold">Price: ${a.price}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No activities found.</p>
              )}
            </div>

            {/* Transfers */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-black">Transfers</h3>
              {results.transfers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                  {results.transfers.map((t) => (
                    <div key={t.id} className="bg-white p-6 shadow-md rounded-xl">
                      <h4 className="text-xl font-bold text-black">
                        {t.from_location} → {t.to_location}
                      </h4>
                      <p className="text-gray-700">{t.type}</p>
                      <p className="text-blue-600 font-bold">Price: ${t.price}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No transfers found.</p>
              )}
            </div>

            {/* Bookings */}
            <div>
              <h3 className="text-2xl font-bold mb-4 text-black">Bookings</h3>
              {results.bookings.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                  {results.bookings.map((b) => (
                    <div key={b.id} className="bg-white p-6 shadow-md rounded-xl">
                      <h4 className="text-xl font-bold text-black">Booking #{b.id}</h4>
                      <p className="text-gray-700">Service: {b.service_type}</p>
                      <p className="text-gray-700">Date: {b.booking_date}</p>
                      <p className="text-blue-600 font-bold">Total: ${b.total_price}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">No bookings found.</p>
              )}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}





