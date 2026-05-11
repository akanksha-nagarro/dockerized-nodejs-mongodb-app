import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { mongoose } from 'mongoose';
import RequestLog from './models/RequestLog.js';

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

app.use(async (req, res, next) => {
    try {
        const requestLog = new RequestLog({
            ip: req.ip,
            method: req.method,
            url: req.url
        });
        await requestLog.save();
        next();
    } catch (err) {
        console.error('Error logging request:', err);
        next();
    }
    });

app.get('/', async (req, res) => {
    try {
        const recentLogs = await RequestLog.find().sort({ requestedAt: -1 }).limit(10);
        return res.json({
            success: true,
            message: 'Welcome to the Request Logger API',
            recentLogs
        });
    } catch (err) {
        console.error('Error handling request:', err);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
});

app.get('/home', async (req, res) => {
  try {
    const logs = await RequestLog
      .find()
      .sort({ requestedAt: -1 })
      .limit(5)

    const logItems = logs.map(log => `
      <li>
        IP: ${log.ip}
        <br/>
        Time: ${new Date(log.requestedAt).toLocaleString()}
      </li>
      <br/>
    `).join('')

    res.send(`
      <html>
        <head>
          <title>Docker Assignment</title>
        </head>

        <body style="font-family: Arial; padding: 40px;">
          <h1>Dockerized Node.js Application</h1>

          <p>Application running successfully with:</p>

          <ul>
            <li>Docker</li>
            <li>Docker Compose</li>
            <li>Nginx Reverse Proxy</li>
            <li>MongoDB</li>
            <li>Express.js</li>
          </ul>

          <h2>Recent Requests</h2>

          <ul>
            ${logItems}
          </ul>
        </body>
      </html>
    `)

  } catch (error) {
    res.status(500).send('Internal Server Error')
  }
})

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route Not Found'
  })
})



