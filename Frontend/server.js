const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:5000';

app.post('/submit', async (req, res) => {
    try {
          console.log('➡️ Received form data:', req.body);
			console.log('➡️ Forwarding to Flask backend at:', `${BACKEND_URL}/api/form`);

      const response = await axios.post(`${BACKEND_URL}/api/form`, req.body);
      console.log('Sending data to:', `${BACKEND_URL}/api/form`);
		console.log('Data:', req.body);

    res.send(`Backend response: ${response.data.message}`);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error sending data to Flask backend.');
  }
});


app.listen(PORT, () => {
	console.log(`Frontend running on http://localhost:${PORT}`);
});
