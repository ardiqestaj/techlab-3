import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fieldAPI } from '../services/api';

const EditField = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    sports: [],
    dimensions: { length: '', width: '' },
    pricePerHour: '',
    surface: '',
    openTime: '',
    closeTime: '',
    image: null,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [fieldLoading, setFieldLoading] = useState(true);

  const sportsOptions = ['football', 'basketball', 'volleyball', 'handball', 'tennis'];

  useEffect(() => {
    fetchField();
  }, [id]);

  const fetchField = async () => {
    try {
      const response = await fieldAPI.getOne(id);
      const field = response.data.data;
      setFormData({
        name: field.name || '',
        sports: field.sports || [],
        dimensions: field.dimensions || { length: '', width: '' },
        pricePerHour: field.pricePerHour || '',
        surface: field.surface || '',
        openTime: field.openTime || '',
        closeTime: field.closeTime || '',
        image: null,
      });
    } catch (error) {
      console.error('Error fetching field:', error);
      setError('Failed to load field');
    } finally {
      setFieldLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'length' || name === 'width') {
      setFormData({
        ...formData,
        dimensions: { ...formData.dimensions, [name]: value },
      });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSportToggle = (sport) => {
    setFormData({
      ...formData,
      sports: formData.sports.includes(sport)
        ? formData.sports.filter((s) => s !== sport)
        : [...formData.sports, sport],
    });
  };

  const handleImageChange = (e) => {
    setFormData({ ...formData, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (formData.sports.length === 0) {
      setError('Please select at least one sport');
      setLoading(false);
      return;
    }

    try {
      const data = new FormData();
      data.append('name', formData.name);
      formData.sports.forEach((sport) => data.append('sports', sport));
      data.append('pricePerHour', formData.pricePerHour);
      data.append('surface', formData.surface);
      data.append('openTime', formData.openTime);
      data.append('closeTime', formData.closeTime);
      if (formData.dimensions.length) {
        data.append('dimensions[length]', formData.dimensions.length);
      }
      if (formData.dimensions.width) {
        data.append('dimensions[width]', formData.dimensions.width);
      }
      if (formData.image) {
        data.append('image', formData.image);
      }

      await fieldAPI.update(id, data);
      alert('Field updated successfully!');
      navigate(`/fields/${id}`);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update field');
    } finally {
      setLoading(false);
    }
  };

  if (fieldLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Edit Field</h1>
        <div className="bg-white rounded-lg shadow-md p-8">
          {error && (
            <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Field Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sports * (Select at least one)
                </label>
                <div className="flex flex-wrap gap-3">
                  {sportsOptions.map((sport) => (
                    <label key={sport} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.sports.includes(sport)}
                        onChange={() => handleSportToggle(sport)}
                        className="mr-2"
                      />
                      <span className="capitalize">{sport}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Length (meters)
                  </label>
                  <input
                    type="number"
                    name="length"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                    value={formData.dimensions.length}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Width (meters)
                  </label>
                  <input
                    type="number"
                    name="width"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                    value={formData.dimensions.width}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price Per Hour ($) *
                </label>
                <input
                  type="number"
                  name="pricePerHour"
                  required
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                  value={formData.pricePerHour}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Surface *
                </label>
                <input
                  type="text"
                  name="surface"
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                  value={formData.surface}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Open Time (hour) *
                  </label>
                  <input
                    type="number"
                    name="openTime"
                    required
                    min="0"
                    max="23"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                    value={formData.openTime}
                    onChange={handleChange}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Close Time (hour) *
                  </label>
                  <input
                    type="number"
                    name="closeTime"
                    required
                    min="0"
                    max="23"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                    value={formData.closeTime}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Field Image (leave empty to keep current)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition disabled:opacity-50"
                >
                  {loading ? 'Updating...' : 'Update Field'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/fields/${id}`)}
                  className="px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditField;




