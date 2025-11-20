import fs from "fs";
import path from "path";

const projectsPath = path.resolve("data/projects.json");
const projects = JSON.parse(fs.readFileSync(projectsPath, "utf8"));

export const renderProjects = (req, res) => {
    res.render("pages/projects", {
        title: "Proyectos",
        projects
    });
};

export const renderProjectDetail = (req, res) => {
    const project = projects.find(p => p.id === Number(req.params.id));

    if (!project) return res.status(404).render("pages/notFound");

    res.render("pages/projectDetail", {
        title: project.title,
        project
    });
};
