const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend working");
});

app.get("/api/students", (req, res) => {
    res.json([
        {
            name: "Test Student",
            email: "test@gmail.com",
            branch: "CSE"
        }
    ]);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});