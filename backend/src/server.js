//package imports
import express from "express";
import cors from "cors"
import dotenv from "dotenv";

//routes and logic imports
import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";



dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

// Endpoint is a combination of URL and HTTP method, that lets client interact with a resource.

//middleware
app.use(
  cors({
  origin: "http://localhost:5173", // allow requests from this origin
  })
);
app.use(express.json()); // this middleware parse JSON bodies: req.body
app.use(rateLimiter); // this middleware will limit the number of requests a client can make to the server in a given time frame

// a simple custom middleware to log the request method and URL
// app.use((req,res,next) => {
//   // console.log("We just got a new request");
//   console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//   next();
// });

app.use("/api/notes", notesRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
  console.log("Server is running on port:", PORT);
  });
});
