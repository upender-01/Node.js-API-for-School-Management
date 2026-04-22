School Management SystemA Node.js and Express.js based API system for managing school data with proximity-based searching using MySQL.🚀 FeaturesAdd School API: Register new schools with their geographical coordinates.List Schools API: Retrieve a list of schools sorted by their proximity to a user-provided location.Geospatial Sorting: Implements the Haversine formula to calculate real-world distances.🛠️ Tech StackBackend: Node.js, Express.js Database: MySQL Documentation: Postman 📋 Database SetupBefore running the application, create the following table in your MySQL instance:SQLCREATE DATABASE school_db;
USE school_db;

CREATE TABLE schools (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255) NOT NULL,
    latitude FLOAT NOT NULL,
    longitude FLOAT NOT NULL
);
⚙️ Installation & Local SetupClone the repository:Bashgit clone <your-repo-link>
cd school-management-backend
Install dependencies:Bashnpm install
Configure Environment:Create a .env file or update the connection settings in server.js with your MySQL credentials (host, user, password, database).Start the server:Bashnpm start
The server will run on http://localhost:3000.📡 API Endpoints1. Add SchoolEndpoint: /addSchool Method: POST Payload: JSON{
  "name": "Example School",
  "address": "123 Street Name, City",
  "latitude": 12.9716,
  "longitude": 77.5946
}
2. List SchoolsEndpoint: /listSchools Method: GET Query Params: latitude, longitude Description: Returns all schools sorted from nearest to farthest based on the provided coordinates.🧪 TestingA complete Postman collection is included in the repository for testing both successful and edge cases.Pro-Tip for SubmissionOnce you've added this file, commit and push it to GitHub:Bashgit add README.md
git commit -m "docs: add project documentation"
git push origin main
This fulfills the Complete API Implementation requirement for Deliverable 1.
