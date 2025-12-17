
import express from "express";
import axios from "axios";
import prisma from "../prismaClient.js";

const router = express.Router();

// Generate OTP
// router.post("/generate-otp", async (req, res) => {
//   try {
//     const { aadhaar } = req.body;

//     const api = await axios.post(
//       "https://sandbox.surepass.io/api/v1/aadhaar-v2/generate-otp",
//       { id_number: aadhaar },
//       {
//         headers: {
//           Authorization: `Bearer ${process.env.SUREPASS_KEY}`,
//         },
//       }
//     );

//     res.json(api.data);
//   } catch (err) {
//     res.status(500).json(err.response?.data || err);
//   }
// });


router.post("/generate-otp", async (req, res) => {
  try {
    const { aadhaar } = req.body;

    console.log("📩 Received Aadhaar:", aadhaar);

    const api = await axios.post(
      "https://sandbox.surepass.io/api/v1/aadhaar-v2/generate-otp",
      { id_number: aadhaar },
      {
        headers: {
          Authorization: `Bearer ${process.env.SUREPASS_KEY}`,
        },
      }
    );

    console.log("✔ Surepass Response:", api.data);

    res.json(api.data);
  } catch (err) {
    console.log("❌ ERROR FROM SUREPASS:", err.response?.data || err.message);
    res.status(500).json(err.response?.data || { error: err.message });
  }
});


// Verify OTP
router.post("/verify-otp", async (req, res) => {
  try {
    const { otp, client_id, aadhaar } = req.body;

    const api = await axios.post(
      "https://sandbox.surepass.io/api/v1/aadhaar-v2/submit-otp",
      { otp, client_id },
      {
        headers: {
          Authorization: `Bearer ${process.env.SUREPASS_KEY}`,
        },
      }
    );

    const kyc = api.data.data;

    const user = await prisma.user.upsert({
      where: { aadhaarNumber: aadhaar },
      update: {
        fullName: kyc.full_name,
        dob: kyc.dob,
        gender: kyc.gender,
        mobile: kyc.mobile,
        kycStatus: "VERIFIED",
      },
      create: {
        aadhaarNumber: aadhaar,
        fullName: kyc.full_name,
        dob: kyc.dob,
        gender: kyc.gender,
        mobile: kyc.mobile,
      },
    });

    res.json({ success: true, user });
  } catch (err) {
    res.status(500).json(err.response?.data || err);
  }
});

export default router;
