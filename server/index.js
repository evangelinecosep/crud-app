require('dotenv').config();
const express = require('express');
const cors = require('cors');
const items = require('./routes/items');

const app = express();

app.use(cors({ origin: 'http://localhost:5173'}));
app.use(express.json());

app.use('/api/items', items);
const port = process.env.PORT || 4000;
app.listen(port, () =>
    console.log(`Server on port ${port}`)
);
