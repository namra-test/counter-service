require("dotenv").config();

const app = require("./app");
const redisClient = require("./redis");

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await redisClient.connect();

    app.listen(PORT, () => {
      console.log(`Server started on port ${PORT}`);
    });

  } catch (err) {
    console.error("Redis connection failed:", err);
    process.exit(1);
  }
})();