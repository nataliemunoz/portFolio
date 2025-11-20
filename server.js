import express from "express";
import expressLayouts from "express-ejs-layouts";
import path from "path";
import indexRoutes from "./routes/index.route.js";
import projectRoutes from "./routes/project.route.js";
import contactRoutes from "./routes/contact.route.js";


const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.set("view engine", "ejs");
app.set("views", path.resolve("views"));
app.use(expressLayouts);
app.set("layout", "./layouts/main");

app.use("/", indexRoutes);
app.use("/projects", projectRoutes);
app.use("/contact", contactRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
