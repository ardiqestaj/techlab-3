# Sport Zone - Frontend

A modern React application for managing sports field bookings.

## Features

- 🏟️ Browse and search sports fields
- 📅 Book fields with date/time selection
- ⭐ Add reviews and ratings
- 📊 View booking statistics (admin/moderator)
- 👤 User authentication with role-based access
- 📱 Responsive design

## Tech Stack

- React 18
- Vite
- React Router
- Axios
- Tailwind CSS
- React Icons

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp env.template .env
```

3. Update `.env` file with your configuration (if needed):
```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Sport Zone
```

4. Start development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3001`

## Build for Production

```bash
npm run build
```

## API Configuration

The frontend uses environment variables for API configuration. The default API URL is set to `http://localhost:5000/api` in the `.env` file.

- For development: Uses the proxy configured in `vite.config.js` (default: `http://localhost:5000`)
- For production: Update `VITE_API_URL` in your `.env` file to point to your production API

**Note**: In Vite, environment variables must be prefixed with `VITE_` to be exposed to the client-side code.

## Test Credentials

- **Admin**: admin@example.com / admin123
- **Moderator**: moderator@example.com / moderator123
- **User**: user1@example.com / user123

## Project Structure

```
src/
├── components/       # Reusable components
│   └── Layout/      # Layout components (Navbar, etc.)
├── context/          # React Context (AuthContext)
├── pages/            # Page components
│   ├── Login.jsx
│   ├── Home.jsx
│   ├── Fields.jsx
│   ├── FieldDetail.jsx
│   ├── CreateField.jsx
│   ├── EditField.jsx
│   ├── Bookings.jsx
│   ├── MyBookings.jsx
│   └── Statistics.jsx
├── services/         # API services
│   └── api.js
├── App.jsx           # Main app component with routing
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Features by Role

### User
- Browse fields
- View field details
- Book fields
- Add reviews
- View own bookings
- Cancel own bookings

### Moderator
- All user features
- View all bookings
- Update booking status
- View statistics
- Edit fields

### Admin
- All moderator features
- Create new fields
- Delete bookings
- Full access to all features

