const fs = require('fs');
const path = require('path');

const harFilePath = path.join('/tmp', 'mitmdump.har');

// Function to load the HAR file and return the entries
function getHarData(after, callback) {
  fs.readFile(harFilePath, 'utf8', (err, data) => {
    if (err) {
      return callback(new Error('Failed to read HAR file.'));
    }

    try {
      const parsedData = JSON.parse(data);
      const entries = parsedData.log.entries || [];

      if (after !== undefined) {
        const afterInt = parseInt(after, 10);
        if (isNaN(afterInt) || afterInt < 0) {
          return callback(new Error('The "after" parameter must be a positive integer.'));
        }

        // Ensure there are enough entries to return
        if (afterInt >= entries.length) {
          return callback(new Error('The "after" parameter exceeds the entries length.'));
        }

        // Slice the entries from the "after" index
        const result = entries.slice(afterInt);
        return callback(null, result);
      }

      // Return all entries if "after" is not provided
      return callback(null, entries);

    } catch (e) {
      return callback(new Error('Failed to parse HAR file.'));
    }
  });
}

module.exports = { getHarData };
