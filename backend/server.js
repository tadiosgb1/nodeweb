const express = require('express');
const awardRoutes = require('./routes/awardRoutes.js');
const subscriberRoutes = require('./routes/subscriberRoutes.js');
const contactRoutes = require('./routes/contactRoutes.js');
const serviceRoutes = require('./routes/serviceRoutes.js');
const teamRoutes = require('./routes/teamRoutes.js');
const testimonialRoutes = require('./routes/testimonialRoutes.js');
const partnerRoutes = require('./routes/partnerRoutes.js');
const categoryRoutes = require('./routes/categoryRoutes.js');
const newsRoutes = require('./routes/newsRoutes.js');
const eventRoutes = require('./routes/eventRoutes.js');
const galleryRoutes = require('./routes/galleryRoutes.js');
const userRoutes = require('./routes/userRoutes.js');
const cors = require('cors');
const app = express();
const PORT = 5000;
const db = require("./models");
app.use(cors());
app.use(express.json());
// Connect and sync DB
db.sequelize.sync({ alter: true })
  .then(() => console.log("📦 Database synced"))
  .catch(err => console.error("❌ DB Error:", err));

app.use("/api/user", userRoutes);
app.use("/api/gallery", galleryRoutes);
app.use("/api/event", eventRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/category", categoryRoutes);
app.use("/api/partner", partnerRoutes);
app.use("/api/testimonial", testimonialRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/service", serviceRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/subscriber", subscriberRoutes);
app.use("/api/award", awardRoutes);
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


