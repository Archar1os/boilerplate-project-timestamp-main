const express = require("express");
const app = express();
const port = 3000;

app.get("/api/:date?", (req, res) => {
	let dateString = req.params.date;

	// Handle empty date parameter
	if (!dateString) {
		const currentDate = new Date();
		return res.json({
			unix: currentDate.getTime(),
			utc: currentDate.toUTCString(),
		});
	}

	// Try to parse the date string
	let date;
	if (!isNaN(dateString)) {
		// If the input is a number, treat it as a Unix timestamp
		date = new Date(parseInt(dateString));
	} else {
		// Try to parse the date string
		date = new Date(dateString);
	}

	// Check if the date is valid
	if (isNaN(date.getTime())) {
		return res.json({ error: "Invalid Date" });
	}

	return res.json({
		unix: date.getTime(),
		utc: date.toUTCString(),
	});
});

app.listen(port, () => {
	console.log(`Timestamp Microservice running on port ${port}`);
});
