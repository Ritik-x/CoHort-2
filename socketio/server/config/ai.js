// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// async function generateMessage(chathistory) {
//   console.log("Prompt value =>", chathistory);

//   if (!chathistory) {
//     throw new Error(
//       "Prompt is undefined. Pass a string to generateMessage(prompt)."
//     );
//   }

//   // model instance
//   const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

//   // API call
//   const result = await model.generateContent(chathistory);

//   return result.response.text();
// }

// // Example run for testing
// // generateMessage("Hello Gemini!").then(console.log).catch(console.error);

// export default generateMessage;

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Ek hi chat session create karenge jisme history rahegi
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

const chat = model.startChat({
  history: [], // runtime memory
});

async function generateMessage(prompt) {
  console.log("User:", prompt);

  if (!prompt) {
    throw new Error(
      "Prompt is undefined. Pass a string to generateMessage(prompt)."
    );
  }

  const result = await chat.sendMessage(prompt);
  const reply = result.response.text();

  console.log("AI:", reply);
  return reply;
}

export default generateMessage;
