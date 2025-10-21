import nodemailer from "nodemailer";
import { supabase } from "./supabaseClient.js";

// Your Gmail credentials
const EMAIL_USER = "dgbologe@gmail.com";
const EMAIL_PASS = "tdqnvapmrfpdwitb"; // your generated app password (no spaces)

// Create reusable transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

// Function to check birthdays and send emails
async function sendBirthdayEmails() {
  const today = new Date().toISOString().slice(5, 10); // MM-DD format

  const { data, error } = await supabase.from("david").select("*");
  if (error) {
    console.error("Error fetching data:", error.message);
    return;
  }

  for (const person of data) {
    const birthDate = new Date(person.t);
    const birthMMDD = birthDate.toISOString().slice(5, 10);

    if (birthMMDD === today) {
      const mailOptions = {
        from: EMAIL_USER,
        to: person.email,
        subject: "🎉 Happy Birthday!",
        text: `Dear ${person.username || "friend"},\n\nWishing you a very happy birthday! 🎂🎉\n\nFrom: Birthday Reminder App`,
      };

      try {
        await transporter.sendMail(mailOptions);
        console.log(`✅ Birthday email sent to ${person.email}`);
      } catch (err) {
        console.error(`❌ Failed to send to ${person.email}:`, err.message);
      }
    }
  }
}

sendBirthdayEmails();