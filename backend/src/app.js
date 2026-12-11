import express from "express";
import Database from "./database/index.js";
import routes from "./routes.js";
import fileRouteConfig from "./config/fileRoutes.cjs"
import cors from "cors";

new Database();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/product-file", fileRouteConfig);
app.use("/category-file", fileRouteConfig);

app.use(routes);

export default app;