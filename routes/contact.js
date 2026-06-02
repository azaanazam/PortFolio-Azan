const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const nodemailer = require('nodemailer'); // Nodemailer ko import kiya

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Simple validation check
    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Please fill all fields',
      });
    }

    // 1. Data database mein save karein
    const newMessage = new Message({
      name,
      email,
      message,
    });
    await newMessage.save();

    // 2. Nodemailer Transporter Setup (Yeh aapki .env file se credentials uthayega)
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // azamazan91@gmail.com
        pass: process.env.EMAIL_PASS, // Aapka App Password (bkzl fbey qnui bltw)
      },
    });

    // 3. Email ki Settings (Aapko khud apne aap ko email aayegi)
    const mailOptions = {
      from: process.env.EMAIL_USER, 
      to: process.env.EMAIL_USER, // Message aapko hi receive hoga
      subject: `💼 New Portfolio Message from ${name}`,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; border: 1px solid #eee; max-width: 600px;">
          <h2 style="color: #333;">You have a new message from your portfolio!</h2>
          <hr/>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #007bff;">
            ${message}
          </div>
        </div>
      `,
    };

    // 4. Email Send Karein (Bina await ke taake user ko response foran mil jaye aur delay na ho)
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error("Nodemailer Error:", error);
      } else {
        console.log("Notification Email Sent: " + info.response);
      }
    });

    // Frontend ko success response bhejein
    res.status(200).json({
      success: true,
      message: 'Message sent successfully and email notification triggered',
    });

  } catch (error) {
    console.error("BACKEND CONTACT ROUTE ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;