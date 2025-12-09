import express from "express";
import execRoutes from "./routes/execRoutes.js";

const app = express();
app.use(express.json());
app.use("/exec", execRoutes);

app.listen(3003, () => console.log("Case3 server listening on 3003"));