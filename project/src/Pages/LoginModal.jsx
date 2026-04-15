import React, { useState } from "react";
import { auth } from "./Firebase"; // apna firebase.js config import karo
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

function LoginModal({ onClose }) {
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState("enterMobile");
  const [confirmationResult, setConfirmationResult] = useState(null);

  // Recaptcha setup
  const setupRecaptcha = () => {
    window.recaptchaVerifier = new RecaptchaVerifier(
      "recaptcha-container",
      { size: "invisible" },
      auth
    );
  };

  // Send OTP
 
 const sendOtp = async () => {
  const res = await fetch("http://localhost:5000/api/send-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mobile })
  });
  const data = await res.json();
  console.log(data);
  if (data.success) {
    setStep("enterOtp");
    alert("OTP sent to your mobile!");
  } else {
    alert("Failed to send OTP");
  }
};


  // Verify OTP
 const verifyOtp = async () => {
  const res = await fetch("http://localhost:5000/api/verify-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ mobile, otp })
  });
  const data = await res.json();
  console.log(data);
  if (data.success) {
    alert("Login successful!");
    onClose();
  } else {
    alert("Invalid OTP");
  }
};

  return (
    <div className="bg-white p-6 rounded shadow-lg w-96">
      <h2 className="text-lg font-bold mb-4">Login to your account</h2>

      {step === "enterMobile" && (
        <>
          <input
            type="text"
            maxLength="10"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="Enter mobile number"
            className="border px-2 py-1 w-full mb-3"
          />
          <button
            onClick={sendOtp}
            className="bg-pink-600 text-white px-4 py-2 rounded w-full"
          >
            Send verification code
          </button>
          <div id="recaptcha-container"></div>
        </>
      )}

      {step === "enterOtp" && (
        <>
          <input
            type="text"
            maxLength="6"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="border px-2 py-1 w-full mb-3"
          />
          <button
            onClick={verifyOtp}
            className="bg-green-600 text-white px-4 py-2 rounded w-full"
          >
            Verify OTP
          </button>
        </>
      )}

      <button
        onClick={onClose}
        className="mt-4 bg-red-500 text-white px-3 py-1 rounded w-full"
      >
        Close
      </button>
    </div>
  );
}

export default LoginModal;
