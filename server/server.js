const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();
const app = express();

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.API_FOOTBALL_KEY;

// ================================
// MIDDLEWARE
// ================================

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..")));

// ================================
// BASIC ROUTE
// ================================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "GoalMatrix AI API is running"
    });
});

// ================================
// STATUS ROUTE
// ================================

app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        server: "GoalMatrix AI",
        apiFootballKey: API_KEY ? "FOUND" : "NOT FOUND"
    });
});

// ================================
// API-FOOTBALL HELPER
// ================================

async function apiFootballRequest(endpoint) {
    if (!API_KEY) {
        throw new Error("API_FOOTBALL_KEY is missing from .env");
    }

    const response = await fetch(
        `https://v3.football.api-sports.io/${endpoint}`,
        {
            method: "GET",
            headers: {
                "x-apisports-key": API_KEY
            }
        }
    );

    const data = await response.json();

    console.log("API-Football response:");
    console.log(JSON.stringify(data, null, 2));

    if (!response.ok) {
        throw new Error(
            `API-Football returned HTTP ${response.status}`
        );
    }

    return data;
}

// ================================
// FIXTURES ROUTE
// ================================

app.get("/api/fixtures", async (req, res) => {
    try {
        const date =
            req.query.date ||
            new Date().toISOString().split("T")[0];

        const endpoint = `fixtures?date=${encodeURIComponent(date)}`;

        const data = await apiFootballRequest(endpoint);

        res.json({
            success: true,
            source: "API-Football",
            date: date,
            count: data.response ? data.response.length : 0,
            fixtures: data.response || [],
            apiResults: data.results || 0,
            apiErrors: data.errors || {}
        });

    } catch (error) {
        console.error("Fixtures error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to load fixtures",
            error: error.message
        });
    }
});

// ================================
// UPCOMING MATCHES ROUTE
// ================================

app.get("/api/upcoming", async (req, res) => {
    try {
        const today = new Date()
            .toISOString()
            .split("T")[0];

        const endpoint = `fixtures?date=${today}`;

        const data = await apiFootballRequest(endpoint);

        res.json({
            success: true,
            source: "API-Football",
            date: today,
            count: data.response ? data.response.length : 0,
            fixtures: data.response || [],
            apiResults: data.results || 0,
            apiErrors: data.errors || {}
        });

    } catch (error) {
        console.error("Upcoming error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to load upcoming matches",
            error: error.message
        });
    }
});

// ================================
// START SERVER
// ================================

app.listen(PORT, () => {
    console.log("------------------------------------");
    console.log("GoalMatrix AI Server");
    console.log(`Server running on port ${PORT}`);
    console.log(
        `API-Football Key: ${API_KEY ? "FOUND" : "NOT FOUND"}`
    );
    console.log("------------------------------------");
});