  import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
  import { getFirestore, addDoc, collection } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

  // ✅ Your Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyB2YoHNqXPRwfa-eKeQ3pcglXlYfQifzVU",
    authDomain: "e-hailing-152e5.firebaseapp.com",
    projectId: "e-hailing-152e5",
    storageBucket: "e-hailing-152e5.firebasestorage.app",
    messagingSenderId: "120783155783",
    appId: "1:120783155783:web:7fce6ec399f21d6ada7762"
  };

  // ✅ Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);

  // ✅ Select the form element
  const form = document.querySelector('form');

  // ✅ Add submit event listener
  form.addEventListener('submit', async (event) => {
    event.preventDefault(); // Prevent page reload

    // Capture input values
    const name = document.getElementById('name').value;
    const surname = document.getElementById('lname').value;
    const email = document.getElementById('email').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    // Create an object with the captured data
    const formData = { name, surname, email, subject, message, timestamp: new Date() };

    try {
      // ✅ Save to Firestore
      await addDoc(collection(db, "StepUpTask"), formData);

      alert("✅ Message sent successfully!");
      form.reset();
    } catch (error) {
      console.error("❌ Error sending message: ", error);
      alert("Something went wrong. Please try again.");
    }
  });

