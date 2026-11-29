const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const authRoutes = require("./routes/authRoutes");
app.use("/api", authRoutes);

const messageRoutes = require("./routes/messageRoutes");
app.use("/api", messageRoutes);

const statusRoutes = require("./routes/statusRoutes");
app.use("/api", statusRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});