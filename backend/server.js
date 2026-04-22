const express = require('express');
const mysql = require('mysql2');
const bodyParser = require('body-parser');


const app = express();
app.use(express.json());
app.use(bodyParser.json());

// Database Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Upendar@2004',
    database: 'school_db'
});

db.connect(err => {
    if (err) throw err;
    console.log('MySQL Connected...');
});

// Helper: Calculate distance (Haversine Formula)
const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371; // Earth's radius in km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
              Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
              Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
};
 app.get('/' , (req, res)=>{
    res.send('Backend is working properly ');
 })
// 1. Add School API 
app.post('/addSchool', (req, res) => {
    const { name, address, latitude, longitude } = req.body;

    // Validation 
    if (!name || !address || typeof latitude !== 'number' || typeof longitude !== 'number') {
        return res.status(400).json({ error: 'All fields are required and must be valid types.' });
    }

    const query = 'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)';
    db.query(query, [name, address, latitude, longitude], (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(201).json({ message: 'School added successfully', id: result.insertId });
    });
});

// 2. List Schools API 
app.get('/listSchools', (req, res) => {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);

    // Validation 
    if (isNaN(userLat) || isNaN(userLon)) {
        return res.status(400).json({ error: 'Valid latitude and longitude are required.' });
    }

    const query = 'SELECT * FROM schools';
    db.query(query, (err, results) => {
        if (err) return res.status(500).send(err);

        // Sort by proximity 
        const sortedSchools = results.map(school => ({
            ...school,
            distance: calculateDistance(userLat, userLon, school.latitude, school.longitude)
        })).sort((a, b) => a.distance - b.distance);

        res.json(sortedSchools);
    });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));