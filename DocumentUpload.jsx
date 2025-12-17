import { useState } from "react";
import axios from "axios";

export default function DocumentUpload({ user }) {
  const [file, setFile] = useState(null);

  const uploadDoc = async () => {
    const form = new FormData();
    form.append("document", file);
    form.append("userId", user.id);
    form.append("docType", "AADHAAR");

    await axios.post("http://localhost:5000/kyc/upload", form);
    alert("Uploaded");
  };

  return (
    <>
      <input type="file" onChange={(e) => setFile(e.target.files[0])} />
      <button onClick={uploadDoc}>Upload</button>
    </>
  );
}
