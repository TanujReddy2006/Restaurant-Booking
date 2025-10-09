import express from "express";
import mysql from "mysql2";
import cors from "cors";
import nodemailer from "nodemailer";

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 5000;

// ===== MySQL connection =====
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "charutanu",
  database: "auth_db",
});

db.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err.message);
  } else {
    console.log("✅ Connected to MySQL Database");
  }
});

// Email transporter setup (Gmail example - replace with your creds)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'vtanujreddy@gmail.com', // Your Gmail address
    pass: 'jjpp ecmf pmwn tovq' // Gmail app password (generate at https://myaccount.google.com/apppasswords after enabling 2FA)
  }
});

// Test endpoint to confirm server is running
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend alive and kicking!" });
});

// ===== CREATE BOOKINGS TABLE (run this once in MySQL) =====
db.query(`
  CREATE TABLE IF NOT EXISTS bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    restaurant_name VARCHAR(100) NOT NULL,
    restaurant_email VARCHAR(100) NOT NULL,
    user_name VARCHAR(100) NOT NULL,
    user_email VARCHAR(100) NOT NULL,
    date DATE NOT NULL,
    time TIME NOT NULL,
    table_name VARCHAR(10) NOT NULL,
    party_size INT NOT NULL,
    status ENUM('pending', 'accepted', 'rejected') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`, (err) => {
  if (err) {
    console.error("Table creation error:", err);
  } else {
    console.log("Bookings table ready!");
  }
});

// ===== CREATE RESTAURANTS TABLE =====
db.query(`
  CREATE TABLE IF NOT EXISTS restaurants (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  )
`, (err) => {
  if (err) {
    console.error("Restaurants table creation error:", err);
  } else {
    console.log("Restaurants table ready!");
  }
});

// ===== REGISTER route =====
app.post("/api/register", (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Check if email exists
  db.query("SELECT * FROM users WHERE email = ?", [email], (err, result) => {
    if (err) {
      console.error("Register query error:", err);
      return res.status(500).json({ message: "Database error" });
    }
    if (result.length > 0) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // Insert user (plain password - not recommended for prod)
    db.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, password],
      (err) => {
        if (err) {
          console.error("Insert error:", err);
          return res.status(500).json({ message: "Insert failed" });
        }
        res.status(201).json({ message: "Registration successful!" });
      }
    );
  });
});

// ===== LOGIN route =====
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password required" });
  }

  db.query(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, result) => {
      if (err) {
        console.error("Login query error:", err);
        return res.status(500).json({ message: "Database error" });
      }
      if (result.length === 0) {
        return res.status(401).json({ message: "Invalid email or password" });
      }

      // Return user (exclude password)
      const { password: _, ...userWithoutPassword } = result[0];

      res.json({ 
        message: "Login successful", 
        user: userWithoutPassword 
      });
    }
  );
});

// ===== PUT /api/profile - Update profile =====
app.put("/api/profile", (req, res) => {
  console.log("PUT /api/profile called with body:", req.body);

  const { email, name } = req.body;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  // Optional fields - only update provided ones
  let updateQuery = "UPDATE users SET ";
  let updateValues = [];

  if (name !== undefined && name.trim() !== '') {
    updateQuery += "name = ?, ";
    updateValues.push(name);
  }

  if (updateValues.length === 0) {
    return res.status(400).json({ message: "No fields to update" });
  }

  updateQuery = updateQuery.slice(0, -2) + " WHERE email = ?";
  updateValues.push(email);

  console.log("Executing query:", updateQuery, "with values:", updateValues);

  db.query(updateQuery, updateValues, (err, result) => {
    if (err) {
      console.error("Profile PUT query error:", err);
      return res.status(500).json({ message: "Database error: " + err.message });
    }
    if (result.affectedRows === 0) {
      console.log("No rows affected - user not found or no change");
      return res.status(404).json({ message: "User not found or no change" });
    }

    console.log("Update successful, affected rows:", result.affectedRows);

    // Return updated user
    db.query("SELECT id, name, email FROM users WHERE email = ?", [email], (err, userResult) => {
      if (err) {
        console.error("Follow-up query error:", err);
        return res.status(500).json({ message: "Database error" });
      }
      res.json({ 
        message: "Profile updated successfully",
        user: userResult[0] 
      });
    });
  });
});

// ===== GET /api/bookings - Fetch user's bookings =====
app.get("/api/bookings", (req, res) => {
  const { email } = req.query;

  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  db.query(
    "SELECT * FROM bookings WHERE user_email = ? ORDER BY created_at DESC",
    [email],
    (err, result) => {
      if (err) {
        console.error("Bookings fetch error:", err);
        return res.status(500).json({ message: "Database error" });
      }
      res.json({ bookings: result });
    }
  );
});

// ===== GET /api/all-bookings - Fetch all bookings for admin =====
app.get("/api/all-bookings", (req, res) => {
  // In production, add auth check here
  db.query(
    "SELECT * FROM bookings ORDER BY created_at DESC",
    (err, result) => {
      if (err) {
        console.error("All bookings fetch error:", err);
        return res.status(500).json({ message: "Database error" });
      }
      res.json({ bookings: result });
    }
  );
});

// ===== POST /api/add-restaurant - Add new restaurant =====
app.post("/api/add-restaurant", (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email required" });
  }

  db.query(
    "INSERT INTO restaurants (name, email) VALUES (?, ?)",
    [name, email],
    (err, result) => {
      if (err) {
        console.error("Add restaurant error:", err);
        return res.status(500).json({ message: "Failed to add restaurant" });
      }
      res.status(201).json({ message: "Restaurant added successfully!" });
    }
  );
});

// ===== POST /api/book - Send booking email to restaurant =====
app.post("/api/book", (req, res) => {
  console.log("POST /api/book HIT! Body:", req.body); // Confirm route is hit

  const { restaurantName, restaurantEmail, userName, userEmail, date, time, table, partySize } = req.body;

  if (!restaurantName || !restaurantEmail || !userName || !userEmail || !date || !time || !table || !partySize) {
    return res.status(400).json({ message: "Missing booking details" });
  }

  // Save booking to DB (status 'pending' by default)
  db.query(
    "INSERT INTO bookings (restaurant_name, restaurant_email, user_name, user_email, date, time, table_name, party_size) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
    [restaurantName, restaurantEmail, userName, userEmail, date, time, table, partySize],
    (err, result) => {
      if (err) {
        console.error("Booking insert error:", err);
        return res.status(500).json({ message: "Failed to save booking" });
      }

      const bookingId = result.insertId;

      // Email to restaurant with accept/reject links
      const mailOptions = {
        from: 'vtanujreddy@gmail.com',
        to: restaurantEmail,
        subject: `New Booking Request for ${restaurantName} - ${date} at ${time}`,
        html: `
          <h2>New Table Booking Request</h2>
          <p><strong>Restaurant:</strong> ${restaurantName}</p>
          <p><strong>User Name:</strong> ${userName}</p>
          <p><strong>User Email:</strong> ${userEmail}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Time:</strong> ${time}</p>
          <p><strong>Table:</strong> ${table}</p>
          <p><strong>Party Size:</strong> ${partySize} persons</p>
          <p><strong>Booking ID:</strong> ${bookingId}</p>
          <p>Click below to respond:</p>
          <a href="http://localhost:5000/api/accept/${bookingId}" style="background: #4CAF50; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Accept Booking</a>
          <br><br>
          <a href="http://localhost:5000/api/reject/${bookingId}" style="background: #f44336; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reject Booking</a>
        `
      };

      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error("Email send error:", error);
          return res.status(500).json({ message: "Failed to send email" });
        }
        console.log("Email sent to restaurant:", info.response);
        res.json({ message: "Booking request sent successfully! Check email for status." });
      });
    }
  );
});

// ===== GET /api/accept/:id - Accept booking =====
app.get("/api/accept/:id", (req, res) => {
  const bookingId = req.params.id;

  db.query("UPDATE bookings SET status = 'accepted' WHERE id = ?", [bookingId], (err, result) => {
    if (err || result.affectedRows === 0) {
      console.error("Accept update error:", err);
      return res.status(500).json({ message: "Failed to accept booking" });
    }

    // Get booking details for user email
    db.query("SELECT * FROM bookings WHERE id = ?", [bookingId], (err, bookingResult) => {
      if (err || bookingResult.length === 0) {
        return res.status(500).json({ message: "Booking not found" });
      }

      const booking = bookingResult[0];

      // Email user with acceptance
      const userMailOptions = {
        from: 'vtanujreddy@gmail.com',
        to: booking.user_email,
        subject: `Booking Confirmed for ${booking.restaurant_name} - ${booking.date} at ${booking.time}`,
        html: `
          <h2>Booking Confirmed!</h2>
          <p>Your booking at <strong>${booking.restaurant_name}</strong> is confirmed.</p>
          <p><strong>Date:</strong> ${booking.date}</p>
          <p><strong>Time:</strong> ${booking.time}</p>
          <p><strong>Table:</strong> ${booking.table_name}</p>
          <p><strong>Party Size:</strong> ${booking.party_size} persons</p>
          <p>Thank you for using ReserVite!</p>
        `
      };

      transporter.sendMail(userMailOptions, (error, info) => {
        if (error) {
          console.error("User acceptance email error:", error);
        }
        console.log("User acceptance email sent:", info ? info.response : 'failed');
      });

      res.redirect('https://your-app-url/thank-you-accepted'); // Redirect to thank you page (update with your app URL)
    });
  });
});

// ===== GET /api/reject/:id - Reject booking =====
app.get("/api/reject/:id", (req, res) => {
  const bookingId = req.params.id;

  db.query("UPDATE bookings SET status = 'rejected' WHERE id = ?", [bookingId], (err, result) => {
    if (err || result.affectedRows === 0) {
      console.error("Reject update error:", err);
      return res.status(500).json({ message: "Failed to reject booking" });
    }

    // Get booking details for user email
    db.query("SELECT * FROM bookings WHERE id = ?", [bookingId], (err, bookingResult) => {
      if (err || bookingResult.length === 0) {
        return res.status(500).json({ message: "Booking not found" });
      }

      const booking = bookingResult[0];

      // Email user with rejection
      const userMailOptions = {
        from: 'vtanujreddy@gmail.com',
        to: booking.user_email,
        subject: `Booking Rejected for ${booking.restaurant_name} - ${booking.date} at ${booking.time}`,
        html: `
          <h2>Booking Rejected</h2>
          <p>Sorry, your booking at <strong>${booking.restaurant_name}</strong> could not be confirmed.</p>
          <p><strong>Date:</strong> ${booking.date}</p>
          <p><strong>Time:</strong> ${booking.time}</p>
          <p><strong>Table:</strong> ${booking.table_name}</p>
          <p><strong>Party Size:</strong> ${booking.party_size} persons</p>
          <p>Please try another time or restaurant.</p>
        `
      };

      transporter.sendMail(userMailOptions, (error, info) => {
        if (error) {
          console.error("User rejection email error:", error);
        }
        console.log("User rejection email sent:", info ? info.response : 'failed');
      });

      res.redirect('https://your-app-url/thank-you-rejected'); // Redirect to thank you page (update with your app URL)
    });
  });
});
// Backend updates for server.js (add if not present)

// ===== GET /api/all-bookings - Fetch all bookings for admin =====
app.get("/api/all-bookings", (req, res) => {
  // In production, add auth check here (e.g., verify admin token)
  db.query(
    "SELECT * FROM bookings ORDER BY created_at DESC",
    (err, result) => {
      if (err) {
        console.error("All bookings fetch error:", err);
        return res.status(500).json({ message: "Database error" });
      }
      res.json({ bookings: result });
    }
  );
});

// Catch-all for debugging 404s
app.use((req, res) => {
  console.log(`404 for ${req.method} ${req.url}`);
  res.status(404).json({ message: "Route not found" });
});

// ===== Start server =====
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log("Test the server at http://localhost:5000/api/test");
});