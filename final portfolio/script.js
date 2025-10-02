document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault(); // stop form from reloading page

  const name = document.getElementById("name").value;
  const countryCode = document.getElementById("countryCode").value;
  const mobileNumber = document.getElementById("mobileNumber").value;
  const email = document.getElementById("email").value;
  const subject = document.getElementById("subject").value;
  const fullMobile = countryCode + mobileNumber;

  const params = new URLSearchParams();
  params.append("name", name);
  params.append("email", email);
  params.append("phone", fullMobile);
  params.append("subject", subject);
  params.append("token", "Ghs82nF9!kLm02QpXz7T"); // must match Apps Script

  try {
    const response = await fetch("https://script.google.com/macros/s/AKfycbx3Obzpor-1slw-d5dcnmK3bJMEVFMJ-YApErCTjWQYv2C4lZ5vCA50RK4sONqCNOh2fg/exec", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
      },
      body: params.toString(),
    });

    const data = await response.json();
    if (data.result === "success") {
      alert("✅ Submitted successfully!");
      document.getElementById("contactForm").reset();
    } else {
      alert("❌ Failed: " + (data.message || "Unknown error"));
    }
  } catch (err) {
    alert("❌ Error: " + err.message);
  }
});
