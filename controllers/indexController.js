import fs from "fs";
import path from "path";

const projectsPath = path.resolve("data/projects.json");
const projects = JSON.parse(fs.readFileSync(projectsPath, "utf8"));

export const renderHome = (req, res) => {
    res.render("pages/home", {
        title: "Inicio",
        projects
    });
};
