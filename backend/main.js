import express from 'express';
import connectDB from './config/db.js';
import userRoutes from './routes/user.route.js'
import cors from 'cors'

const app = express();
app.use(express.json());
const PORT = 3001;   // ✅ declare variable

connectDB();
app.use(cors());
app.use("/users",userRoutes)

app.get('/', (req, res) => {
  res.json({ msg: 'CRUD' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
