import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { mongoose } from 'mongoose';

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// connect to DB
mongoose
    .connect(process.env.MONGO_URI
        // , {
        // useNewUrlParser: true,
        // useUnifiedTopology: true,
    // }
)
    .then(() => {
        console.log('Connected to MongoDB');
        const PORT = process.env.PORT || 3000;
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Server is running on port ${PORT}`);
        });
    })

    .catch((err) => console.error('MongoDB connection error:', err));

app.get('/', (req, res) => {
    console.log('Received request at /');
    res.json({ message: 'Hello, World!' });
});


