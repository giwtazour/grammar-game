import OpenAI from "openai";

export async function GET(req) {
  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  const prompt = `
  Return a single JSON object in the exact format below, nothing else:

{
  "verbs": [
    {
      "irregular": "<base form>",
      "pastParticiple": "<past participle>"
    }
  ]
}

- Do NOT include explanations, extra text, or comments.
- Return exactly 20 verb objects.
- irregular verbs.
- Only valid JSON.

  `;

  const completion = await client.chat.completions.create({
    model: "gpt-4.1",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: "Return only valid JSON" },
      { role: "user", content: prompt },
    ],
  });
  console.log(completion.choices[0].message.content);
  const data = JSON.parse(completion.choices[0].message.content);

  return Response.json(data);
}
