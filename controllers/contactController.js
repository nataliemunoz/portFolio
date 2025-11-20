export const showContactForm = (req, res) => {
    res.render("contact", { title: "Contacto" });
};

export const sendContactForm = (req, res) => {
    const { name, email, message } = req.body;

    console.log("Nuevo mensaje recibido:");
    console.log({ name, email, message });

    res.render("contact", { 
        title: "Contacto",
        success: "¡Gracias por contactarme! Te escribiré pronto." 
    });
};
