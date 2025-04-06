import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <h1>Contact Us</h1>
      <p>If you have any questions or inquiries, feel free to reach out to us.</p>
      <form>
        <label  className="sendl1">Name:</label>
        <input type="text" placeholder="Enter your name" />

        <label className="sendl2">Email:</label>
        <input type="email" placeholder="Enter your email" />

        <label className="sendl2">Message:</label>
        <textarea placeholder="Enter your message"></textarea>

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

export default Contact;
