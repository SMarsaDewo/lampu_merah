const express = require('express');
const path = require("path");
const app = express();
const PORT  = process.env.PORT || 4000;


// Layani file static dari daftar folder /public
app.use(express.static(path.join(__dirname, "public")));




app.listen(PORT, () => {
    console.log(`Server jalan di http://localhost: ${PORT} `)
});
