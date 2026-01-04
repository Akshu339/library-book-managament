const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(
  "mongodb://localhost:27017/libraryDB"
)
.then(() => console.log("MongoDB Connected Successfully"))
.catch((err) => console.log("MongoDB Error:", err));

app.use("/api/books", require("./routes/bookRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
