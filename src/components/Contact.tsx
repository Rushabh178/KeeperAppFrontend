import { useState } from 'react';
import axios from 'axios';
import './Contact.css';

const Contact = () => {
  const [email, setEmail] = useState('');
  const [userName, setUserName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = {
      username: userName,
      email: email,
      message: message,
    };

    try {
      await axios.post('http://localhost:8080/public/feedback', data);
      setStatus('Message sent successfully!');
      setUserName('');
      setEmail('');
      setMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
      setStatus('Failed to send message. Please try again later.');
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrapper">
        <div className="contact-info">
          <h2>Let's Connect</h2>
          <p>
            Got a question, suggestion, or just want to say hi?
            We'd love to hear from you. Fill out the form and we'll get back to you soon.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your name"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Your message"
            rows="5"
            cols="40"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
          <button type="submit">Send Message</button>
        </form>

        {status && <p className="form-status">{status}</p>}
      </div>
    </section>
  );
};

export default Contact;
