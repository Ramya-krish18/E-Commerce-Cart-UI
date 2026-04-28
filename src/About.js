import React from "react";
function About() {
  return (
    <div style={styles.container}>
      <h1>About Miniworld</h1>

      <p style={styles.text}>
        Welcome to <b>Miniworld</b>, your one-stop destination for a seamless
        online shopping experience. We bring you a wide range of quality
        products at affordable prices.
      </p>

      <p style={styles.text}>
        Our mission is to make shopping easy, fast, and reliable. From fashion
        to electronics, Miniworld ensures every product meets high standards
        of quality and value.
      </p>

      <p style={styles.text}>
        We focus on customer satisfaction, secure payments, and fast delivery
        to make your shopping journey smooth and enjoyable.
      </p>

      <h3>Why Choose Us?</h3>
      <ul style={styles.list}>
        <li>✔ High-quality products</li>
        <li>✔ Affordable prices</li>
        <li>✔ Fast delivery</li>
        <li>✔ Secure payments</li>
        <li>✔ 24/7 customer support</li>
      </ul>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
  },
  text: {
    fontSize: "18px",
    marginBottom: "15px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    fontSize: "18px",
  },
};

export default About;