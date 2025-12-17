import { useState } from "react";
import LoginAadhaar from "./LoginAadhaar";
import OtpVerify from "./OtpVerify";
import DocumentUpload from "./DocumentUpload";

function App() {
  const [step, setStep] = useState("login");
  const [otpData, setOtpData] = useState(null);
  const [user, setUser] = useState(null);

  // Step 1: OTP Send हो जाए
  const handleOtpSent = (data) => {
    setOtpData(data);
    setStep("verify");
  };

  // Step 2: OTP Verify हो जाए
  const handleVerify = (u) => {
    setUser(u);
    setStep("upload");
  };

  return (
    <div style={{ padding: 20 }}>
      {step === "login" && <LoginAadhaar onOtpSent={handleOtpSent} />}
      {step === "verify" && <OtpVerify data={otpData} onVerify={handleVerify} />}
      {step === "upload" && <DocumentUpload user={user} />}
    </div>
  );
}

export default App;
