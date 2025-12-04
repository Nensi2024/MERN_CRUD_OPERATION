const express = require("express");
const app = express();
const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors")
app.use(cors())
const userRouter = require("./router/userRoutes")
app.use(express.json());
mongoose
  .connect(process.env.URI)
  .then(() => {
    console.log("connected succesfully");

    app.listen(process.env.PORT || 5000, (err) => {
      if (err) console.log(err);
      console.log("runnung successfully at ", process.env.PORT);
    });
  })
  .catch((error) => {
    console.log("error", error);
  });

  app.use("/api/user",userRouter);

