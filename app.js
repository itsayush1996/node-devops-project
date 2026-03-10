const express = require("express");
const mongoose = require("mongoose");
const redis = require("redis");

const app = express();

// Environment variables
const PORT = process.env.PORT || 8090;
const MONGO_URI = process.env.MONGO_URI;
const REDIS_HOST = process.env.REDIS_HOST;
const REDIS_PORT = process.env.REDIS_PORT;

console.log("Starting Node DevOps Application...");

// MongoDB Connection
mongoose.connect(MONGO_URI)
.then(() => {
    console.log("MongoDB connected successfully");
})
.catch((err) => {
    console.error("MongoDB connection error:", err);
});

// Redis Connection
const redisClient = redis.createClient({
    socket: {
        host: REDIS_HOST,
        port: REDIS_PORT
    }
});

redisClient.connect()
.then(() => {
    console.log("Redis connected successfully");
})
.catch((err) => {
    console.error("Redis connection error:", err);
});

// Root Endpoint
app.get("/", (req, res) => {
    console.log("Root endpoint accessed");
    res.send("🚀 Node DevOps Application Running Successfully");
});

// Health Check Endpoint
app.get("/health", (req, res) => {
    console.log("Health check endpoint called");
    res.json({
        status: "ok",
        message: "Application is healthy"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
