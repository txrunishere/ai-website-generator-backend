import { aiResponse } from "../services/ai.service.js";

const handleGenerateCode = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt.trim()) {
      return res.json({
        success: false,
        response: "Please enter a prompt to generate the code...",
      });
    }

    const response = await aiResponse(prompt);

    if (response) {
      return res.json({
        success: true,
        response,
      });
    } else {
      return res.json({
        success: false,
        response: "Something went wrong while generating response",
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      response:
        "Something went wrong while generating response " + error.message,
    });
  }
};

export { handleGenerateCode };
