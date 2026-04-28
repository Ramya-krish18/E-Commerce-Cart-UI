import React, { useState } from "react";
function Contact1() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent successfully!Keep Shopping!");
    console.log(form);
  };

  return (
    <div style={styles.container}>
      <h1>Contact Us</h1>
      <p>Have questions?Tell us your thoughts & your ideas.</p>

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
          required
          style={styles.input}
        />

        <textarea
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
          style={styles.textarea}
        />

        <button type="submit" style={styles.button}>
          Send Message
        </button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  form: {
    maxWidth: "400px",
    margin: "20px auto",
    display: "flex",
    flexDirection: "column",
  },
  input: {
    padding: "10px",
    marginBottom: "15px",
    fontSize: "16px",
  },
  textarea: {
    padding: "10px",
    height: "100px",
    marginBottom: "15px",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    background: "#6e1c61",
    color: "#fff",
    border: "none",
    cursor: "pointer",
  },
};

export default Contact1;