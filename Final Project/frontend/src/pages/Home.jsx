import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { fieldAPI } from '../services/api';
import { getImageUrl } from '../utils/imageUtils';
import { FaStar, FaMapMarkerAlt, FaClock, FaDollarSign } from 'react-icons/fa';

const Home = () => {
  const [fields, setFields] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFields();
  }, []);

  const fetchFields = async () => {
    try {
      const response = await fieldAPI.getAll({ limit: 6 });
      setFields(response.data.data || []);
    } catch (error) {
      console.error('Error fetching fields:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Welcome to Sport Zone
            </h1>
            <p className="text-xl md:text-2xl mb-8">
              Book your favorite sports field and enjoy the game!
            </p>
            <Link
              to="/fields"
              className="inline-block bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
            >
              Explore Fields
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Fields */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Fields</h2>
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden animate-pulse">
                <div className="h-48 bg-gray-200"></div>
                <div className="p-6">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {fields.map((field) => (
              <Link
                key={field._id}
                to={`/fields/${field._id}`}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                {field.image && (
                  <img
                    src={getImageUrl(field.image)}
                    alt={field.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=Field+Image';
                    }}
                  />
                )}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{field.name}</h3>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {field.sports?.map((sport) => (
                      <span
                        key={sport}
                        className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-full"
                      >
                        {sport}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center">
                      <FaStar className="text-yellow-400 mr-1" />
                      <span>{field.averageRating?.toFixed(1) || '0.0'}</span>
                    </div>
                    <div className="flex items-center">
                      <FaDollarSign className="mr-1" />
                      <span>{field.pricePerHour}/hr</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
        <div className="text-center mt-8">
          <Link
            to="/fields"
            className="inline-block bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-6 py-3 rounded-lg font-semibold hover:from-primary-600 hover:to-secondary-600 transition-all shadow-lg"
          >
            View All Fields
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;

