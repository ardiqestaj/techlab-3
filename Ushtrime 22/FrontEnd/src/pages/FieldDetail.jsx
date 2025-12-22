import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fieldAPI, bookingAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import { getImageUrl } from "../utils/imageUtils";
import {
  FaStar,
  FaDollarSign,
  FaClock,
  FaMapMarkerAlt,
  FaUser,
} from "react-icons/fa";

const FieldDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [field, setField] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingData, setBookingData] = useState({
    startTime: "",
    endTime: "",
    sport: "",
  });
  const [reviewData, setReviewData] = useState({
    rating: 5,
    comment: "",
  });
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchField();
  }, [id]);

  const fetchField = async () => {
    try {
      const response = await fieldAPI.getOne(id);
      setField(response.data.data);
    } catch (error) {
      console.error("Error fetching field:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await bookingAPI.create(id, bookingData);
      alert("Booking created successfully!");
      setShowBookingForm(false);
      setBookingData({ startTime: "", endTime: "", sport: "" });
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create booking");
    }
  };

  const handleReview = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await fieldAPI.addReview(id, reviewData);
      alert("Review added successfully!");
      setShowReviewForm(false);
      setReviewData({ rating: 5, comment: "" });
      fetchField();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to add review");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  if (!field) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Field not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {field.image && (
            <img
              src={getImageUrl(field.image)}
              alt={field.name}
              className="w-full h-96 object-cover"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/1200x400?text=Field+Image";
              }}
            />
          )}
          <div className="p-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {field.name}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">
                  Field Information
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <span className="font-medium w-32">Sports:</span>
                    <div className="flex flex-wrap gap-2">
                      {field.sports?.map((sport) => (
                        <span
                          key={sport}
                          className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm"
                        >
                          {sport}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center">
                    <FaDollarSign className="mr-2 text-gray-600" />
                    <span className="font-medium w-32">Price:</span>
                    <span>${field.pricePerHour} per hour</span>
                  </div>
                  <div className="flex items-center">
                    <FaClock className="mr-2 text-gray-600" />
                    <span className="font-medium w-32">Hours:</span>
                    <span>
                      {field.openTime}:00 - {field.closeTime}:00
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium w-32">Surface:</span>
                    <span>{field.surface}</span>
                  </div>
                  {field.dimensions && (
                    <div className="flex items-center">
                      <span className="font-medium w-32">Dimensions:</span>
                      <span>
                        {field.dimensions.length}m × {field.dimensions.width}m
                      </span>
                    </div>
                  )}
                  <div className="flex items-center">
                    <FaStar className="mr-2 text-yellow-400" />
                    <span className="font-medium w-32">Rating:</span>
                    <span>{field.averageRating?.toFixed(1) || "0.0"}</span>
                    <span className="ml-2 text-gray-500">
                      ({field.reviews?.length || 0} reviews)
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold mb-4">Actions</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => {
                      if (!user) {
                        navigate("/login");
                        return;
                      }
                      setShowBookingForm(!showBookingForm);
                    }}
                    className="w-full bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-secondary-600 transition-all shadow-lg"
                  >
                    Book This Field
                  </button>
                  {user && (
                    <button
                      onClick={() => setShowReviewForm(!showReviewForm)}
                      className="w-full bg-gray-200 text-gray-800 px-6 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                    >
                      Add Review
                    </button>
                  )}
                </div>
              </div>
            </div>

            {showBookingForm && user && (
              <div className="bg-gray-50 p-6 rounded-lg mb-8">
                <h3 className="text-xl font-semibold mb-4">Book This Field</h3>
                {error && (
                  <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                  </div>
                )}
                <form onSubmit={handleBooking}>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sport
                      </label>
                      <select
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                        value={bookingData.sport}
                        onChange={(e) =>
                          setBookingData({
                            ...bookingData,
                            sport: e.target.value,
                          })
                        }
                      >
                        <option value="">Select Sport</option>
                        {field.sports?.map((sport) => (
                          <option key={sport} value={sport}>
                            {sport}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Start Time
                      </label>
                      <input
                        type="datetime-local"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                        value={bookingData.startTime}
                        onChange={(e) =>
                          setBookingData({
                            ...bookingData,
                            startTime: e.target.value,
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        End Time
                      </label>
                      <input
                        type="datetime-local"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                        value={bookingData.endTime}
                        onChange={(e) =>
                          setBookingData({
                            ...bookingData,
                            endTime: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition"
                    >
                      Confirm Booking
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowBookingForm(false)}
                      className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {showReviewForm && user && (
              <div className="bg-gray-50 p-6 rounded-lg mb-8">
                <h3 className="text-xl font-semibold mb-4">Add Review</h3>
                {error && (
                  <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                  </div>
                )}
                <form onSubmit={handleReview}>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rating
                    </label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            setReviewData({ ...reviewData, rating: star })
                          }
                          className={`text-3xl ${
                            star <= reviewData.rating
                              ? "text-yellow-400"
                              : "text-gray-300"
                          }`}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Comment
                    </label>
                    <textarea
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                      rows="4"
                      value={reviewData.comment}
                      onChange={(e) =>
                        setReviewData({
                          ...reviewData,
                          comment: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="flex space-x-3">
                    <button
                      type="submit"
                      className="bg-primary-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-primary-700 transition"
                    >
                      Submit Review
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowReviewForm(false)}
                      className="bg-gray-200 text-gray-800 px-6 py-2 rounded-lg font-semibold hover:bg-gray-300 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Reviews Section */}
            <div>
              <h3 className="text-2xl font-semibold mb-6">Reviews</h3>
              {field.reviews && field.reviews.length > 0 ? (
                <div className="space-y-4">
                  {field.reviews.map((review, index) => (
                    <div key={index} className="bg-gray-50 p-4 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <FaUser className="mr-2 text-gray-600" />
                          <span className="font-medium">User</span>
                        </div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <FaStar
                              key={i}
                              className={`${
                                i < review.rating
                                  ? "text-yellow-400"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      {review.comment && (
                        <p className="text-gray-700">{review.comment}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500">
                  No reviews yet. Be the first to review!
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FieldDetail;
