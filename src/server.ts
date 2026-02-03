import "dotenv/config";
import express from "express";
import petRouter from "./router/petRouter.js"
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/pets", petRouter);

app.listen(PORT, () => console.log(`listening port ${PORT}`));
