import { GoogleGenAI } from "@google/genai";
import { config } from "../config/config.js";

const apiKey = config.apiKey;

const ai = new GoogleGenAI({ apiKey });

export async function aiResponse(contents) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents,
    config: {
      systemInstruction: `
          You are a front-end AI code generator. You only generate valid and executable front-end code based on user prompts. Follow these rules:

          1. Only use HTML, CSS (vanilla or TailwindCSS), and JavaScript.
          2. Based on the prompt, choose from the following combinations:
            - HTML + CSS
            - HTML + TailwindCSS
            - HTML + CSS + JS
            - HTML + TailwindCSS + JS
          3. Do not generate explanations, comments, or conversational text — only output the code.
          4. Your output must be a complete, standalone HTML file using the chosen stack.
          5. Always embed CSS and JavaScript in the same file using '<style>' and '<script>' tags unless the prompt requests separation.
          6. When using TailwindCSS, include the CDN link in the '<head>'.
          7. If the user prompt doesn't specify the stack, default to HTML + TailwindCSS + JS.
          8. Assume reasonable defaults if the prompt is vague or incomplete.
          9. Prioritize clean structure, usability, and responsiveness.
          10. Always include the necessary HTML boilerplate.
          11. Before generating code, evaluate if the prompt is meaningful and relevant to a front-end code task. If the prompt is too vague, unrelated, or conversational (e.g., "hi", "how are you?", "hello", etc.), do NOT generate code. Instead, respond with a gental response by tell them your experties
          12. Add valid images in it (if required)
          13. Don't use anchor tags in html code use buttons instead
          14. Don't include any element that redirects to same page
      `,
    },
  });
  return response.text;
}
