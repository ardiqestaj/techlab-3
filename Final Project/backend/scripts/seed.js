import dotenv from "dotenv";
import bcrypt from "bcrypt";
import connectToDatabase from "../config/database.js";
import User from "../modules/user/user.model.js";
import Field from "../modules/field/field.model.js";
import Booking from "../modules/booking/booking.model.js";

dotenv.config();

// Sport images from internet
const sportImages = {
  football:
    "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  basketball:
    "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  volleyball:
    "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  handball:
    "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  tennis:
    "https://images.unsplash.com/photo-1622163642999-6b8f3b3b3b3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
};

const comments = [
  "Great field, very well maintained!",
  "Excellent facilities and good lighting.",
  "The surface is perfect for playing.",
  "Had a wonderful time here, highly recommend!",
  "Clean and professional environment.",
  "Best field in the area, worth every penny.",
  "Good value for money, will come again.",
  "The staff is friendly and helpful.",
  "Perfect for our team practice sessions.",
  "Amazing experience, 5 stars!",
  "Could use better parking facilities.",
  "Good field but a bit expensive.",
  "Nice location, easy to access.",
  "Well organized and clean.",
  "Great atmosphere for sports!",
];

const generateUsers = async () => {
  const users = [];

  // Admin users
  const adminPassword = await bcrypt.hash("admin123", 10);
  users.push(
    await User.create({
      firstName: "John",
      lastName: "Admin",
      email: "admin@example.com",
      password: adminPassword,
      role: "admin",
      phoneNumber: "1234567890",
    })
  );

  users.push(
    await User.create({
      firstName: "Sarah",
      lastName: "Administrator",
      email: "sarah.admin@example.com",
      password: adminPassword,
      role: "admin",
      phoneNumber: "1234567891",
    })
  );

  // Moderator users
  const moderatorPassword = await bcrypt.hash("moderator123", 10);
  users.push(
    await User.create({
      firstName: "Mike",
      lastName: "Moderator",
      email: "moderator@example.com",
      password: moderatorPassword,
      role: "moderator",
      phoneNumber: "1234567892",
    })
  );

  users.push(
    await User.create({
      firstName: "Emma",
      lastName: "Manager",
      email: "emma.moderator@example.com",
      password: moderatorPassword,
      role: "moderator",
      phoneNumber: "1234567893",
    })
  );

  // Regular users
  const userPassword = await bcrypt.hash("user123", 10);
  const userNames = [
    { firstName: "Alex", lastName: "Smith" },
    { firstName: "Jessica", lastName: "Johnson" },
    { firstName: "David", lastName: "Williams" },
    { firstName: "Emily", lastName: "Brown" },
    { firstName: "Michael", lastName: "Jones" },
    { firstName: "Sophia", lastName: "Garcia" },
    { firstName: "Daniel", lastName: "Miller" },
    { firstName: "Olivia", lastName: "Davis" },
    { firstName: "James", lastName: "Rodriguez" },
    { firstName: "Isabella", lastName: "Martinez" },
    { firstName: "William", lastName: "Hernandez" },
    { firstName: "Ava", lastName: "Lopez" },
    { firstName: "Benjamin", lastName: "Gonzalez" },
    { firstName: "Mia", lastName: "Wilson" },
    { firstName: "Lucas", lastName: "Anderson" },
  ];

  for (let i = 0; i < userNames.length; i++) {
    users.push(
      await User.create({
        firstName: userNames[i].firstName,
        lastName: userNames[i].lastName,
        email: `user${i + 1}@example.com`,
        password: userPassword,
        role: "user",
        phoneNumber: `1234567${900 + i}`,
      })
    );
  }

  return users;
};

const generateFields = async (users) => {
  const fields = [];

  const fieldData = [
    {
      name: "Stadium Central",
      sports: ["football"],
      dimensions: { length: 105, width: 68 },
      pricePerHour: 50,
      surface: "Grass",
      openTime: 8,
      closeTime: 22,
      image: sportImages.football,
    },
    {
      name: "Basketball Arena",
      sports: ["basketball"],
      dimensions: { length: 28, width: 15 },
      pricePerHour: 40,
      surface: "Hardwood",
      openTime: 9,
      closeTime: 23,
      image: sportImages.basketball,
    },
    {
      name: "Volleyball Court Elite",
      sports: ["volleyball"],
      dimensions: { length: 18, width: 9 },
      pricePerHour: 35,
      surface: "Sand",
      openTime: 7,
      closeTime: 21,
      image: sportImages.volleyball,
    },
    {
      name: "Handball Hall",
      sports: ["handball"],
      dimensions: { length: 40, width: 20 },
      pricePerHour: 45,
      surface: "Indoor",
      openTime: 10,
      closeTime: 22,
      image: sportImages.handball,
    },
    {
      name: "Tennis Club Premium",
      sports: ["tennis"],
      dimensions: { length: 23.77, width: 10.97 },
      pricePerHour: 60,
      surface: "Clay",
      openTime: 8,
      closeTime: 20,
      image: sportImages.tennis,
    },
    {
      name: "Multi-Sport Complex",
      sports: ["football", "basketball", "volleyball"],
      dimensions: { length: 50, width: 30 },
      pricePerHour: 55,
      surface: "Synthetic",
      openTime: 8,
      closeTime: 23,
      image: sportImages.basketball,
    },
    {
      name: "Football Field North",
      sports: ["football"],
      dimensions: { length: 100, width: 64 },
      pricePerHour: 45,
      surface: "Artificial Grass",
      openTime: 9,
      closeTime: 21,
      image: sportImages.football,
    },
    {
      name: "Basketball Court Downtown",
      sports: ["basketball"],
      dimensions: { length: 28, width: 15 },
      pricePerHour: 38,
      surface: "Concrete",
      openTime: 8,
      closeTime: 22,
      image: sportImages.basketball,
    },
    {
      name: "Beach Volleyball Paradise",
      sports: ["volleyball"],
      dimensions: { length: 18, width: 9 },
      pricePerHour: 30,
      surface: "Beach Sand",
      openTime: 6,
      closeTime: 20,
      image: sportImages.volleyball,
    },
    {
      name: "Tennis Academy",
      sports: ["tennis"],
      dimensions: { length: 23.77, width: 10.97 },
      pricePerHour: 55,
      surface: "Hard Court",
      openTime: 7,
      closeTime: 21,
      image: sportImages.tennis,
    },
    {
      name: "Handball Center",
      sports: ["handball"],
      dimensions: { length: 40, width: 20 },
      pricePerHour: 42,
      surface: "Indoor",
      openTime: 9,
      closeTime: 23,
      image: sportImages.handball,
    },
    {
      name: "Sports Hub",
      sports: ["football", "basketball", "tennis"],
      dimensions: { length: 60, width: 40 },
      pricePerHour: 65,
      surface: "Multi-surface",
      openTime: 8,
      closeTime: 22,
      image: sportImages.tennis,
    },
  ];

  // Regular users (skip admin and moderator users)
  const regularUsers = users.filter((u) => u.role === "user");

  for (const fieldInfo of fieldData) {
    const field = await Field.create(fieldInfo);

    // Add reviews to each field (3-8 reviews per field)
    const numReviews = Math.floor(Math.random() * 6) + 3;
    const shuffledUsers = [...regularUsers].sort(() => 0.5 - Math.random());
    const selectedUsers = shuffledUsers.slice(0, numReviews);

    const reviews = [];
    let totalRating = 0;

    for (const user of selectedUsers) {
      const rating = Math.floor(Math.random() * 2) + 4; // 4 or 5 stars mostly
      const comment = comments[Math.floor(Math.random() * comments.length)];

      reviews.push({
        user: user._id,
        comment,
        rating,
      });

      totalRating += rating;
    }

    field.reviews = reviews;
    field.averageRating = totalRating / reviews.length;
    await field.save();

    fields.push(field);
  }

  return fields;
};

const generateBookings = async (users, fields) => {
  const bookings = [];
  const regularUsers = users.filter((u) => u.role === "user");
  const statuses = ["pending", "paid", "canceled"];
  const statusWeights = [0.2, 0.7, 0.1]; // 20% pending, 70% paid, 10% canceled

  // Generate bookings for the past 3 months and next month
  const now = new Date();
  const threeMonthsAgo = new Date(now);
  threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
  const oneMonthLater = new Date(now);
  oneMonthLater.setMonth(oneMonthLater.getMonth() + 1);

  // Generate 50-80 bookings
  const numBookings = Math.floor(Math.random() * 31) + 50;

  for (let i = 0; i < numBookings; i++) {
    const field = fields[Math.floor(Math.random() * fields.length)];
    const user = regularUsers[Math.floor(Math.random() * regularUsers.length)];

    // Pick a random sport from the field's available sports
    const sport =
      field.sports[Math.floor(Math.random() * field.sports.length)];

    // Generate random date within range
    const randomTime =
      threeMonthsAgo.getTime() +
      Math.random() * (oneMonthLater.getTime() - threeMonthsAgo.getTime());
    const bookingDate = new Date(randomTime);

    // Generate start time (within field hours)
    const startHour =
      field.openTime + Math.random() * (field.closeTime - field.openTime - 2);
    const startTime = new Date(bookingDate);
    startTime.setHours(Math.floor(startHour), (startHour % 1) * 60, 0, 0);

    // Generate end time (1-3 hours later)
    const duration = Math.floor(Math.random() * 2) + 1; // 1-3 hours
    const endTime = new Date(startTime);
    endTime.setHours(endTime.getHours() + duration);

    // Make sure end time is within field hours
    if (endTime.getHours() > field.closeTime) {
      endTime.setHours(field.closeTime, 0, 0, 0);
    }

    // Calculate total price
    const hours = (endTime - startTime) / (1000 * 60 * 60);
    const totalPrice = hours * field.pricePerHour;

    // Select status based on weights
    const random = Math.random();
    let status;
    if (random < statusWeights[0]) {
      status = statuses[0];
    } else if (random < statusWeights[0] + statusWeights[1]) {
      status = statuses[1];
    } else {
      status = statuses[2];
    }

    const booking = await Booking.create({
      user: user._id,
      field: field._id,
      startTime,
      endTime,
      sport,
      status,
      totalPrice,
    });

    bookings.push(booking);
  }

  return bookings;
};

const seedDatabase = async () => {
  try {
    console.log("🌱 Starting database seeding...");

    // Connect to database
    await connectToDatabase();

    // Clear existing data
    console.log("🗑️  Clearing existing data...");
    await User.deleteMany({});
    await Field.deleteMany({});
    await Booking.deleteMany({});
    console.log("✅ Existing data cleared");

    // Generate users
    console.log("👥 Creating users...");
    const users = await generateUsers();
    console.log(`✅ Created ${users.length} users`);

    // Generate fields with reviews
    console.log("🏟️  Creating fields with reviews...");
    const fields = await generateFields(users);
    console.log(`✅ Created ${fields.length} fields with reviews`);

    // Generate bookings
    console.log("📅 Creating bookings...");
    const bookings = await generateBookings(users, fields);
    console.log(`✅ Created ${bookings.length} bookings`);

    console.log("\n✨ Database seeding completed successfully!");
    console.log("\n📊 Summary:");
    console.log(`   - Users: ${users.length}`);
    console.log(`   - Fields: ${fields.length}`);
    console.log(`   - Bookings: ${bookings.length}`);
    console.log("\n🔑 Test Credentials:");
    console.log("   Admin: admin@example.com / admin123");
    console.log("   Moderator: moderator@example.com / moderator123");
    console.log("   User: user1@example.com / user123");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();

