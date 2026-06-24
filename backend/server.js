const express = require("express");
const cors = require("cors");
require("dotenv").config();


const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const startupRoutes = require("./routes/startupRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const profileRoutes = require("./routes/profileRoutes");
const errorHandler = require("./middleware/errorMiddleware");



const app = express();



// Middleware

const allowedOrigins = [
    process.env.CLIENT_URL,
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175"
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (like mobile apps or curl requests)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.includes(origin) || origin.startsWith("http://localhost:")) {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

app.use(express.json());



// MongoDB Connection

connectDB();




// Auth Routes

app.use("/api/auth", authRoutes);



// Startup Routes
app.use("/api/startups", startupRoutes);

// Application Routes
app.use("/api/applications", applicationRoutes);

// Profile Routes
app.use("/api/profiles", profileRoutes);




// Test Route

app.get("/", (req, res) => {

    res.json({

        message: "StartupHub Backend Running 🚀"

    });

});

// Error Middleware
app.use(errorHandler);





const PORT = process.env.PORT || 5000;



app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});