import { useState } from "react";
import axios from "axios";
import "./LoginAadhaar.css";

export default function LoginAadhaar({ onOtpSent }) {
  const [aadhaar, setAadhaar] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendOtp = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await axios.post("http://localhost:5000/auth/generate-otp", {
        aadhaar,
      });

      onOtpSent({ client_id: res.data.data.client_id, aadhaar });
    } catch (err) {
      setError("OTP send failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="lux-page">
      <div className="glow"></div>

      <div className="lux-card">
        <div className="flag">🇮🇳</div>
        <h1>Aadhaar Authentication</h1>
        <p>Fast • Secure • Government Verified</p>

        <div className="lux-input">
          <input
            type="text"
            value={aadhaar}
            maxLength={12}
            onChange={(e) => setAadhaar(e.target.value.replace(/\D/g, ""))}
            required
          />
          <label>Aadhaar Number</label>
          <span></span>
        </div>

        <button
          disabled={loading || aadhaar.length !== 12}
          onClick={sendOtp}
        >
          {loading ? <div className="pulse-loader"></div> : "Generate OTP"}
        </button>

        <div className="trust">
          🔐 UIDAI compliant • End-to-End Encrypted
        </div>
      </div>

      {/* 🔴 ERROR POPUP */}
      {error && (
        <div className="popup-backdrop">
          <div className="popup">
            <div className="popup-icon">❌</div>
            <h3>OTP Failed</h3>
            <p>{error}</p>
            <button onClick={() => setError("")}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}
