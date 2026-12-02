
const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// Temporary in-memory storage
const submissions = [];

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// GET: Home page
app.get("/", (req, res) => {
    res.render("index", {
        errors: [],
        formData: {}
    });
});

// POST: Handle form submission
app.post("/submit", (req, res) => {
    const {
        fullName,
        email,
        phone,
        subject,
        message,
        contactMethod,
        skills,
        consent
    } = req.body;

    const formData = {
        fullName: (fullName || "").trim(),
        email: (email || "").trim(),
        phone: (phone || "").trim(),
        subject: subject || "",
        message: (message || "").trim(),
        contactMethod: contactMethod || "",
        skills: Array.isArray(skills)
            ? skills
            : skills ? [skills] : [],
        consent
    };

    const errors = [];

    // Server-side validation
    if (formData.fullName.length < 3 || formData.fullName.length > 50) {
        errors.push("Name must contain 3 to 50 characters.");
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        errors.push("Please enter a valid email address.");
    }

    if (!/^[0-9]{10}$/.test(formData.phone)) {
        errors.push("Phone number must contain exactly 10 digits.");
    }

    const allowedSubjects = [
        "General Inquiry",
        "Technical Support",
        "Internship",
        "Project Collaboration"
    ];

    if (!allowedSubjects.includes(formData.subject)) {
        errors.push("Please select a valid subject.");
    }

    if (formData.message.length < 10 || formData.message.length > 500) {
        errors.push("Message must contain 10 to 500 characters.");
    }

    if (!["Email", "Phone"].includes(formData.contactMethod)) {
        errors.push("Please select a contact method.");
    }

    const allowedSkills = ["HTML", "CSS", "JavaScript", "React", "Node.js"];

    if (
        formData.skills.length === 0 ||
        formData.skills.some(skill => !allowedSkills.includes(skill))
    ) {
        errors.push("Please select at least one valid skill.");
    }

    if (formData.consent !== "yes") {
        errors.push("Please accept the consent checkbox.");
    }

    // If validation fails, return to form
    if (errors.length > 0) {
        return res.status(400).render("index", {
            errors,
            formData
        });
    }

    // Store only validated submissions
    const newSubmission = {
        id: submissions.length + 1,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
        contactMethod: formData.contactMethod,
        skills: formData.skills,
        submittedAt: new Date().toLocaleString()
    };

    submissions.push(newSubmission);

    res.render("success", {
        submission: newSubmission,
        totalSubmissions: submissions.length
    });
});

// GET: View temporary submissions
app.get("/submissions", (req, res) => {
    res.render("submissions", {
        submissions
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`ConnectSpace Task 2 running at http://localhost:${PORT}`);
});
