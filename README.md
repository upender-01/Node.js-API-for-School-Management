 📚 School Management System API

A Node.js + Express.js based backend system for managing school data, with proximity-based search using MySQL and geospatial calculations.

🚀 Features
➕ Add School API
Register new schools with name, address, and geographic coordinates.
📍 List Schools API
Fetch all schools sorted based on proximity to a user’s location.
🌍 Geospatial Sorting
Uses the Haversine formula to calculate real-world distances between coordinates.
🛠️ Tech Stack
Backend: Node.js, Express.js
Database: MySQL
API Testing: Postman
📋 Database Setup

Before running the project, create the database and table:

CREATE DATABASE school_db;
USE school_db;

CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL
);
⚙️ Installation & Local Setup
1️⃣ Clone the Repository
git clone <your-repo-link>
cd school-management-backend
2️⃣ Install Dependencies
npm install
3️⃣ Configure Environment

Create a .env file (or update server.js) with your MySQL credentials:

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=school_db
PORT=3000
4️⃣ Start the Server
npm start

🚀 Server will run at:

http://localhost:3000
📡 API Endpoints
1️⃣ Add School
Endpoint: /addSchool
Method: POST
Payload:
{
  "name": "Example School",
  "address": "123 Street Name, City",
  "latitude": 12.9716,
  "longitude": 77.5946
}
2️⃣ List Schools
Endpoint: /listSchools
Method: GET
Query Parameters:
latitude=<value>&longitude=<value>
Description:
Returns all schools sorted from nearest to farthest based on user location.
🧪 Testing
A Postman collection is included in the repository.
Covers:
✅ Successful API calls
⚠️ Edge cases (invalid inputs, missing fields)
📌 Project Highlights
Efficient distance-based sorting
Clean RESTful API design
Scalable backend structure
Real-world geolocation logic implementation
📤 Deployment / Submission Tip

After adding this README:

git add README.md
git commit -m "docs: add project documentation"
git push origin main
👨‍💻 Author

Bhukya Upender
B.Tech (ECE), IIT BHU Varanasi
