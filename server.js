const express = require('express')
const app = express()
const port = 3000

app.get('/get-har', (req, res) => {
  const queryKeys = Object.keys(req.query)

  // Allow only 0 or 1 param, and it must be "after"
  if (queryKeys.length > 1 || (queryKeys.length === 1 && queryKeys[0] !== 'after')) {
    return res.status(400).json({ error: 'Only the "after" parameter is allowed.' })
  }

  const after = req.query.after

  // No "after" — valid case
  //PARAMSIZ ÇAĞIRILINCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA!!!!
  if (after === undefined) {
    return res.json({ message: 'GET /get-har called with no "after" parameter.' })
  }

  // "after" repeated
  if (Array.isArray(after)) {
    return res.status(400).json({ error: 'The "after" parameter must appear only once.' })
  }

  // "after" must be a positive integer
  if (!/^\d+$/.test(after)) {
    return res.status(400).json({ error: 'The "after" parameter must be a positive integer.' })
  }
  //PARAMLI ÇAĞRILINCAAAAAAAAAAAAAAAAA!!!!!!!!!!!!!!!!!!!!!!!!!1
  res.json({ after: Number(after) })
})

app.listen(port, () => {
  console.log(`App is running on port ${port}`)
})
