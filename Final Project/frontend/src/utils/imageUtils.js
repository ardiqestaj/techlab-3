/**
 * Get the full image URL
 * If image starts with http:// or https://, return as is
 * Otherwise, prepend the API base URL from environment
 */
export const getImageUrl = (imagePath) => {
  if (!imagePath) return null;
  
  // If image already has http:// or https://, return as is
  if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
    return imagePath;
  }
  
  // Get API base URL from environment variable
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
  
  // Extract base URL (remove /api if present, or use default)
  let baseUrl;
  if (apiUrl.startsWith('http://') || apiUrl.startsWith('https://')) {
    // Full URL provided, extract base
    baseUrl = apiUrl.replace('/api', '');
  } else if (apiUrl.startsWith('/api')) {
    // Relative path, use current origin
    baseUrl = window.location.origin;
  } else {
    // Default fallback
    baseUrl = 'http://localhost:5000';
  }
  
  // Remove leading slash from image path if present
  const cleanPath = imagePath.startsWith('/') ? imagePath.slice(1) : imagePath;
  
  return `${baseUrl}/${cleanPath}`;
};

