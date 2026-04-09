const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendWaterReminder = async (to, plantName) => {
  await transporter.sendMail({
    from: `"Plantcare 🌱" <${process.env.EMAIL_USER}>`,
    to,
    subject: "🌱 Time to Water Your Plant",
    text: `Reminder: Please water your plant "${plantName}" today.`,
  });
};

module.exports = sendWaterReminder;
