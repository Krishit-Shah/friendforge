
import nodemailer from 'nodemailer';

export default async function handler(req, res) {
    console.log("DEBUG: API contact handler hit!");
    console.log("Body:", req.body);

    // Quick echo to verify connectivity
    if (req.query.ping) {
        return res.status(200).json({ pong: true });
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { name, email, projectType, budget, message } = req.body || {};

    console.log("Processing form for:", email);

    if (!name || !email || !message) {
        return res.status(400).json({
            success: false,
            error: "Name, email, and message are required.",
        });
    }

    const CONTACT_EMAIL = process.env.CONTACT_EMAIL || "friendforge.in@gmail.com";

    if (!process.env.GMAIL_APP_PASSWORD) {
        console.error("GMAIL_APP_PASSWORD is not set.");
        return res.status(500).json({
            success: false,
            error: "Email is not configured (missing credentials).",
        });
    }

    const transporters = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.CONTACT_EMAIL || CONTACT_EMAIL,
            pass: process.env.GMAIL_APP_PASSWORD,
        },
    });

    const budgetLabel =
        {
            "5k-15k": "₹5,000 – ₹15,000 (Small website / landing page)",
            "15k-30k": "₹15,000 – ₹30,000 (Business website / redesign)",
            "30k-60k": "₹30,000 – ₹60,000 (Web app / dashboard / custom features)",
            "60k-plus": "₹60,000+ (Complex or long-term project)",
            custom: "Not sure yet / Custom",
        }[budget] || budget || "—";

    const projectTypeLabel =
        {
            web: "Web Development",
            design: "UI/UX Design",
            backend: "API & Backend Systems",
            full: "Web + Design",
            other: "Other",
        }[projectType] || projectType || "—";

    const text = [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project Type: ${projectTypeLabel}`,
        `Project Budget: ${budgetLabel}`,
        "",
        "Message:",
        message,
    ].join("\n");

    const html = `
    <p><strong>Name:</strong> ${escapeHtml(name)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Project Type:</strong> ${escapeHtml(projectTypeLabel)}</p>
    <p><strong>Project Budget:</strong> ${escapeHtml(budgetLabel)}</p>
    <hr />
    <p><strong>Message:</strong></p>
    <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
  `;

    try {
        console.log("Sending email...");
        await transporters.sendMail({
            from: `"FriendForge Contact" <${CONTACT_EMAIL}>`,
            to: CONTACT_EMAIL,
            replyTo: email,
            subject: `[FriendForge] Contact from ${name}`,
            text,
            html,
        });
        console.log("Email sent successfully.");
        return res.json({ success: true });
    } catch (err) {
        console.error("Contact send error:", err);
        return res.status(500).json({
            success: false,
            error: "Failed to send message: " + err.message,
        });
    }
}

function escapeHtml(s) {
    if (typeof s !== "string") return "";
    return s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}
