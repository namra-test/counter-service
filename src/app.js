require("dotenv").config();

const express = require("express");
const log = require("./logger");
const redisClient = require("./redis");

const app = express();

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Hello Counter Service"
  });
});

app.get("/health", (req, res) => {
  res.json({
    success: true,
    status: "UP",
    environment: process.env.APP_ENV
  });
});

app.get("/counter", async (req, res) => {
  const count = await redisClient.incr("counter");

  log(`Counter endpoint called value=${count}`);

  res.json({
    success: true,
    counter: count,
    redis: `${process.env.REDIS_HOST}:${process.env.REDIS_PORT}`
  });
});

module.exports = app;