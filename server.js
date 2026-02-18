const express = require('express');
const app = express();
const cors = require('cors');
require('dotenv').config();


//!middleware start
app.use(express.json());
app.use(cors());
//! middleware end

const port = process.env.PORT || 3000;




app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})