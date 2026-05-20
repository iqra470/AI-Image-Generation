const express = require("express");
const router = express.Router();

const axios = require("axios");
const FormData = require("form-data");


// ============================================
// GENERATE PROMPT
// ============================================

router.post("/", async (req, res) => {

  try {

    if (!req.files || !req.files.image) {

      return res.status(400).json({
        message: "No image uploaded",
      });
    }

    const image = req.files.image;

    // form data
    const formData = new FormData();

    formData.append(
      "image",
      image.data,
      image.name
    );

    // 🔥 YOUR HF URL
    const response = await axios.post(
      "https://YOUR-SPACE.hf.space/generate",
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    res.json(response.data);

  } catch (err) {

    console.log(err.response?.data || err.message);

    res.status(500).json({
      message: "Error generating prompt",
    });
  }
});


// ============================================
// GENERATE IMAGE
// ============================================

router.post("/image", async (req, res) => {

  try {

    const { prompt } = req.body;

    const response = await axios.post(
      "https://iqra-ai-vision-ai.hf.space/generate",
      {
        prompt,
      }
    );

    res.json(response.data);

  } catch (err) {

    console.log(err.response?.data || err.message);

    res.status(500).json({
      message: "Error generating image",
    });
  }
});

module.exports = router;