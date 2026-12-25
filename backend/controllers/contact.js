
const nodemailer = require("nodemailer");

exports.getcontact = (req, res) => {
    res.render("home_packages/contact", {
        activePage: "contact"
    });
};

exports.postcontact = async (req, res) => {
    const { name, email, phone, message } = req.body;

    try {
        // Gmail configuration
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        });

        // Email details
        const mailOptions = {
            from: `"DreamDay Wedding" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `New Contact Message from ${name}`,
            html: `
                <h3>New Contact Request</h3>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Phone:</strong> ${phone}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
            `
        };

        await transporter.sendMail(mailOptions);

        req.flash(
            "success_msg",
            "Your message has been sent successfully!"
        );

        res.redirect("/contact");

    } catch (error) {
        console.error("Error sending email:", error);

        req.flash(
            "error_msg",
            "Something went wrong. Please try again later."
        );

        res.redirect("/contact");
    }
};
