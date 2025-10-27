import { initializeApp } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/12.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDprjFRyCKkFPijEcpiKJN52Z3cfFSHj7M",
  authDomain: "bright-path-website-253ec.firebaseapp.com",
  projectId: "bright-path-website-253ec",
  storageBucket: "bright-path-website-253ec.appspot.com",
  messagingSenderId: "163700292089",
  appId: "1:163700292089:web:3af41ad33f1350d6fae528",
  measurementId: "G-WR5KVF6CCK"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const form = document.getElementById("clientForm");
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();

  try {
    await addDoc(collection(db, "clients"), { 
      name, 
      age, 
      phone, 
      email, 
      timestamp: new Date() 
    });
    alert("✅ Thank you! Your details have been submitted successfully.");

    // WhatsApp auto message
    const message = `New Client Registered:%0AName: ${name}%0AAge: ${age}%0APhone: ${phone}%0AEmail: ${email}`;
    window.open(`https://api.whatsapp.com/send?phone=916309573040&text=${message}`, "_blank");

    form.reset();
  } catch (error) {
    console.error("❌ Error saving data: ", error);
    alert("Error saving data. Check console for details.");
  }
});

window.showSection = function(id) {
  document.querySelectorAll("section").forEach(sec => sec.style.display = "none");
  document.getElementById(id).style.display = "block";
};
