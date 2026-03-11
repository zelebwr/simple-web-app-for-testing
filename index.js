const express = require('express');
const app = express();
const port = process.env.PORT || 3000; 

app.get('/', (req, res) => {
    res.send(`
        <html style="font-family: system-ui, sans-serif; background: #0f0f13; color: #e5e5e5; text-align: center; padding: 10%;">
            <h1 style="color: #ff4b4b;">Cloud Demo: Speed & Agility</h1>
            <p>This application was deployed automatically via GitHub integration.</p>
            <p>Current Instance Status: <strong>Online</strong></p>
        </html>
        `);
});

app.get('/api/stress/', (req, res) => {
    let result = 0; 
    for (let i = 0; i < 500000000; i++) {
        result += i;
    }
    res.json({ message: "High-load process completed.", computationalResult: result });
});

app.listen(port, () => {
    console.log(`Server is successfully running on port ${port}`);
});