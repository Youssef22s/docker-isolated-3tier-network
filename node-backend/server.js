const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
const port = 3000;

const mongoUrl = 'mongodb://mongodb:27017'; 

app.get('/', async (req, res) => {
  try {
    const client = await MongoClient.connect(mongoUrl);
    const db = client.db('testdb');

    await db.collection('logs').insertOne({ time: new Date() });
    const count = await db.collection('logs').countDocuments();
    
    client.close();
    res.send(`Hello from Node.js Backend! Connected to MongoDB successfully. Total logs: ${count}`);
  } catch (error) {
    res.status(500).send(`Backend working, but failed to connect to MongoDB: ${error.message}`);
  }
});

app.listen(port, () => {
  console.log(`Backend listening at http://localhost:${port}`);
});
