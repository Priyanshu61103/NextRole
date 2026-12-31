import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const model = "openai/gpt-oss-120b";

// onToken is the callback function which is teling ki user ki taraf se koi reply aaya he with the help of socket.io
export async function streamingInterviewMessages(messages, onToken) {
  // Apne messages se kewal role , content use kar liya not using createdAt , updatedAt from it
  const formattedMessages = messages.map((data) => ({
    role: data.role,
    content: data.content,
  }));

  // humne model ko message diye with temp,max_tokens to be used and stream:true means jaise data aate jaye usse use karte jao
  // temperature jitna kam hogaa utna jyada probability me sochne wale words llm use karega
  const response = await groq.chat.completions.create({
    model,
    messages: formattedMessages,
    temperature: 0.6,
    max_tokens: 300,
    stream: true,
  });

  let fullReply = "";

  // chunk is that data received because of stream:true
  for await (const chunk of response) {
    // delta wo chunk ka text he agar hoga to okay nahi to ""
    const delta = chunk.choices[0].delta.content || "";
    if (delta) {
      fullReply += delta;
      if (onToken) {
        onToken(delta);
      }
    }
  }

  return fullReply;
}

// jab stream : true hoti he to chunk aata he then we use delta and jab stream:false aati he and pura message 
// aata he then we use message

// role: system => model ko bataa rahe he kya karna he
// role : assistant => ye previous messages he jo model ne banaye he
// role : user => hamara data jo hum de rahe he aur jispe evaluation karna he

export async function evaluateInterview(
  messages,
  positionTitle,
  targetCompany,
) {
  const transcript = messages
    .filter((data) => data.role != "system")
    .map((data) => `${data.role.toUpperCase()} : ${data.content}`)
    .join("\n\n");
  const response = await groq.chat.completions.create({
    model,
    temperature: 0.3,
    messages: [{
      role: "system",
      content: `You are evaluating a mock interview for a "${positionTitle}" role at a "${targetCompany}" company.
      Return ONLY valid JSON in this exact format:
      {
      "score": <number from 1 to 10>,
      "summary":"2-3 concise sentences summarizing the candidate's overall performance, technical depth, and communication.",
      "strengths": ["specific strength 1", "specific strength 2"],
      "pointsToImprove": ["actionable improvement 1", "actionable improvement 2"]
      }`,
    },{
       role:"user",
       content:transcript 
    }],
    stream: false,
    "response_format":{"type":"json_object"}
  });

  const rawContent = response.choices[0].message.content;
  console.log(rawContent);
  return JSON.parse(rawContent);
}
