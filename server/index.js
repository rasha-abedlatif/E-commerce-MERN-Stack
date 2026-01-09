// basic setup for every server
import express from "express"
import cors from "cors"
import mongoose from "mongoose";
import * as dotenv from "dotenv";
import UserRouter from "./routes/User.js";
import ProductRoutes from "./routes/Products.js"
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "50mb"}));
app.use(express.urlencoded({ extended: true}));


app.get("/", async(req,res)=> {
    res.status(200).json({
        message:"Hello Developers"
    });
});

app.use("/api/user", UserRouter);
app.use("/api/products", ProductRoutes);

// error handel
app.use((err, req, res, next)=> {
    const status = err.status || 500;
    const message = err.message || "Something went wrong";
    return res.status(status).json({
        success : false,
        status,
        message,
    });
});

// connect our database
const connectDB = async () => {
  mongoose.set("strictQuery", true);
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MONGO DB");
};


// create a function for the server
const startSever = async () => {
  try {
    await connectDB();
    app.listen(8080, () =>
      console.log("Server started on port 8080")
    );
  } catch (error) {
    console.log(error);
  }
};

startSever();