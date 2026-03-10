const express = require("express");
const path = require("path");
const checkTime = require("./middleware/checkTime");

const app = express();
const PORT = 3000;

// middleware
app.use(checkTime);

// static files
app.use(express.static("public"));

// routes
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views/home.html"));
});

app.get("/services", (req, res) => {
    res.sendFile(path.join(__dirname, "views/services.html"));
});

app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "views/contact.html"));
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});