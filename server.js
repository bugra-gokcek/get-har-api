const express = require('express');
const { getHarData } = require('./getHarData'); // Importing the getHarData function

const app = express();
const port = 3000;

app.get('/get-har', (req, res) => {
  const queryKeys = Object.keys(req.query);

  // Allow only 0 or 1 param, and it must be "after"
  if (queryKeys.length > 1 || (queryKeys.length === 1 && queryKeys[0] !== 'after')) {
    return res.status(400).json({ error: 'Only the "after" parameter is allowed.' });
  }

  const after = req.query.after;

  getHarData(after, (err, entries) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const response = {
      entryCount: entries.length,
      entries,
    };

    if (after !== undefined) {
      response.after = after;
    }

    res.json(response);
  });
});

app.listen(port, () => {
  console.log(`App is running on port ${port}`);
});
