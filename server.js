const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
connectDB();

const corsOptions = {
    origin: '*',            // allow requests from any origin
    methods: ['GET','POST','PUT','DELETE','OPTIONS'], // allowed methods
    allowedHeaders: ['Content-Type', 'Authorization'], // allowed headers
};

app.use(cors(corsOptions));
app.use(express.json());

app.use('/tasks', taskRoutes);

const PORT = 5003;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
