// handle uncaught exceptonal  handler
const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
process.on("uncaughtException", (err) => {
  console.log("UnCaught Exception Shuting Down........🔥");
  console.log(err.name, err.message);
  process.exit(1);
});
const app = require("./app");
const connectDB = require("./confiq/db");
const PORT = process.env.PORT;
connectDB();
const server = app.listen(PORT, () => {
  console.log(`the app is running on port ${PORT}`);
});
process.on("unhandledRejection", (err) => {
  console.log("UNHANDLE Rejection Shuting Down........🔥");
  console.log(err);
  server.close(() => {
    process.exit(1);
  });
});
