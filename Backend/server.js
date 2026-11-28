const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// HOME
app.get("/", (req, res) => {
res.send("WorkNest Backend is running!");
});

// GET PROVIDERS
app.get("/api/providers", async (req, res) => {
try {
const [providers] = await db.query(
"SELECT provider_id, name, service, experience, location FROM providers"
);

    res.json(providers);
} catch (error) {
    console.error("Providers error:", error.message);
    res.status(500).json({ message: "Could not load providers." });
}

});

// GET BOOKINGS
app.get("/api/bookings", async (req, res) => {
try {
const [bookings] = await db.query(
"SELECT * FROM bookings ORDER BY booking_id DESC"
);

    res.json(bookings);
} catch (error) {
    console.error("Bookings error:", error.message);
    res.status(500).json({ message: "Could not load bookings." });
}

});

// CREATE BOOKING
app.post("/api/bookings", async (req, res) => {
try {
const {
user_id,
provider_id,
booking_date
} = req.body;

    if (!user_id || !provider_id || !booking_date) {
        return res.status(400).json({
            message: "User, provider aur booking date required hain."
        });
    }

    const [users] = await db.query(
        "SELECT user_id FROM users WHERE user_id = ?",
        [user_id]
    );

    if (users.length === 0) {
        return res.status(400).json({
            message: "User database mein nahi mila."
        });
    }

    const [providers] = await db.query(
        "SELECT provider_id FROM providers WHERE provider_id = ?",
        [provider_id]
    );

    if (providers.length === 0) {
        return res.status(400).json({
            message: "Provider database mein nahi mila."
        });
    }

    const [result] = await db.query(
        `INSERT INTO bookings (user_id, provider_id, booking_date, status)
         VALUES (?, ?, ?, 'Pending')`,
        [user_id, provider_id, booking_date]
    );

    res.status(201).json({
        message: "Booking database mein save ho gayi!",
        booking_id: result.insertId
    });

} catch (error) {
    console.error("Create booking error:", error.message);

    res.status(500).json({
        message: "Booking save nahi ho paayi."
    });
}

});

// START SERVER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
console.log(`WorkNest server running on http://localhost:${PORT}`);
});
