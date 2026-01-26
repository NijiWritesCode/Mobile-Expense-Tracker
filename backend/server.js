import express from "express";
import router from "./src/router/ExpenseRouter.js";
import { connectDb } from "./src/config/db.js";
import cors from 'cors'

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

app.use(express.json());


app.use("/api/expense", router);

app.listen(8020, "0.0.0.0", () => {
	connectDb().then(console.log("Running on http://localhost:8020"));
});
