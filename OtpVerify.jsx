import { useState } from "react";
import axios from "axios";

export default function OtpVerify({ data, onVerify }) {
  const [otp, setOtp] = useState("");

  const verifyOtp = async () => {
    const res = await axios.post("http://localhost:5000/auth/verify-otp", {
      otp,
      client_id: data.client_id,
      aadhaar: data.aadhaar,
    });
    onVerify(res.data.user);
  };

  return (
    <div>
      <input value={otp} onChange={e => setOtp(e.target.value)} />
      <button onClick={verifyOtp}>Verify</button>
    </div>
  );
}
