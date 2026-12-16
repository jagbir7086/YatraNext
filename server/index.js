const express = require('express');
const app = express();
app.get('/', (req, res) => {
    res.send('hello jagbir singh, backend server is ready')
})
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
