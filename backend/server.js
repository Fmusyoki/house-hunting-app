const express  = require('express');
const dotenv   = require('dotenv');
const mongoose = require('mongoose');
const cors     = require('cors');

dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

app.use('/api/listings', require('./routes/listings'));
app.use('/api/admin',    require('./routes/admin'));    // ← add this

app.listen(process.env.PORT || 5000, () => console.log('Server running on port 5000'));
mongoose.connection.on('error', err => console.log('DB ERROR:', err));
mongoose.connection.on('connected', () => console.log('DB CONNECTED SUCCESSFULLY'));