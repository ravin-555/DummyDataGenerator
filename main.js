// Generate a dummy data in this format in a collection called employees in a db called company

// {
//     name: "Ram",
//     language: "Python",
//     salary: 45000000,
//     city: "New York",
//     isManager: true
// }

// Generate 10 such records when a button called generate data is clicked!
// Create an Express app with mongoose to acheive it
// Everytime the button is clicked, you should clear the collection 


import express from "express";
import mongoose from "mongoose";
import path from "path"
import { fileURLToPath } from 'url';
import { dirname } from 'path';

import cors from "cors";
// to use __dirname from Es module since __dirname is only applicaple for common js
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


const app = express()
const PORT = process.env.PORT || 3000;  // is flexible - it can use different ports based on the environment

// Parse incoming JSON bodies automatically
// e.g., if frontend sends JSON { "userMessage": "Hello" }
// then req.body = { userMessage: "Hello" }
app.use(cors());
app.use(express.json());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));


// Define a route to serve your main HTML file
app.get("/", (req, res) => {
    // res.send("HEllo Namaste!")
    res.sendFile(path.join(__dirname, "index.html"));

})

// importing schema from company.js
import { company, connectDB } from "./models/company.js";
// Example API endpoint : connecting to frontend by fetching on frontend
app.get('/api/data', (req, res) => {
    const data = { message: 'Hello from Express API!' };
    res.json(data);
});

app.post('/api/submit', async (req, res) => {
    // Handle submitted data
    try {
        await connectDB(); // connecting to database
        await company.deleteMany({}); // This will empty all documents and then allows to insert ten random documents at a time
        const { userobj } = req.body; // this returns random array from index.js
        // inserting to database
        for await (const element of userobj) {
            // inserting each document which is in form of obj in the userobj
            const Employee = new company(element); // This creates a new MongoDB document in memory, shaped by our schema.
            await Employee.save();
        }
           
        res.json({ success: true, received: userobj });
    }
    catch (err) {
        console.error("Error while inserting data", err);
    }

});

app.listen(PORT, () => {
    console.log("Listnening to port : " + PORT);
})

