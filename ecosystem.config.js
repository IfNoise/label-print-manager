module.exports = {
  apps : [{
    name   : "label_printer_manager",
    script : "./app.js",
    env_production: {
      NODE_ENV: "production",
      PORT: 4000,
      MONGODB_URI: "mongodb://127.0.0.1:27017/plants",
      JWT_SECRET: "surinagro ddweed chueaploeng",
      BASE_URL: "http://127.0.0.1"
    },
    env_development: {
      NODE_ENV: "development",
      PORT: 4000,
      MONGODB_URI: "mongodb://127.0.0.1:27017/plants",
      JWT_SECRET: "surinagro ddweed chueaploeng",
      BASE_URL: "http://127.0.0.1"
    }
  }]
}
