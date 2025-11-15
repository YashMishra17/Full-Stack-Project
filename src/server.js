const express = require("express");
const app = express();
const cors = require("cors");
const sessionRoutes = require("./routes/sessions");

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));
app.use("/sessions", sessionRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));
