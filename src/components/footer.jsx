import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#282828",
        color: "#fff",
        padding: "40px 20px",
        fontFamily: "Arial, sans-serif",
        fontSize: "14px",
        display: "flex",
        flexDirection: "column",
        minHeight: "30vh", // full viewport height
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-around",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div style={{ flex: "1 1 200px", margin: "10px" }}>
          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            Myntra
          </div>
          <p>Explore a wide range of fashion and lifestyle products.</p>
        </div>

        <div style={{ flex: "1 1 150px", margin: "10px" }}>
          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            Customer Care
          </div>
          {["Contact Us", "FAQ", "Shipping", "Returns"].map((item) => (
            <a
              key={item}
              href="#"
              style={{ display: "block", color: "#ccc", textDecoration: "none", marginBottom: "6px" }}
            >
              {item}
            </a>
          ))}
        </div>

        <div style={{ flex: "1 1 150px", margin: "10px" }}>
          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>
            Useful Links
          </div>
          {["About Us", "Careers", "Blog", "Terms & Conditions"].map((item) => (
            <a
              key={item}
              href="#"
              style={{ display: "block", color: "#ccc", textDecoration: "none", marginBottom: "6px" }}
            >
              {item}
            </a>
          ))}
        </div>

        <div style={{ flex: "1 1 150px", margin: "10px" }}>
          <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "10px" }}>Follow Us</div>
          <div style={{ display: "flex", gap: "10px" }}>
            <img
              style={{ width: "24px", height: "24px", cursor: "pointer" }}
              src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
              alt="Facebook"
            />
            <img
              style={{ width: "24px", height: "24px", cursor: "pointer" }}
              src="https://cdn-icons-png.flaticon.com/512/733/733558.png"
              alt="Instagram"
            />
            <img
              style={{ width: "24px", height: "24px", cursor: "pointer" }}
              src="https://cdn-icons-png.flaticon.com/512/733/733579.png"
              alt="Twitter"
            />
          </div>
        </div>
      </div>

      <p style={{ textAlign: "center", marginTop: "30px", color: "#aaa" }}>
        © 2025 Myntra. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
