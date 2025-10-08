// Make sure to include the following import:
// import {GoogleGenAI} from '@google/genai';


import OpenAI from "openai";

const geminiApiKey = process.env.GEMINI_API_KEY || 'AIzaSyBi8T_t_3B9vQkAlFfX8DVD-MeqH6EHlM4'; // Default to a placeholder if not set
console.log("Using Gemini API Key:", geminiApiKey); // Log the API key for debugging purposes

console.log("Using OpenAI API Key:", process.env.OPENAI_API_KEY); // Log the API key for debugging purposes

const openai = new OpenAI({
    apiKey: geminiApiKey,
    baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/"
});


export const generateArticle = async (req, res) => {
  console.log("Generating article with request body:", req.body);
    // Ensure the request body contains the necessary fields
    if (!req.body || !req.body.topic || !req.body.length) {
        return res.status(400).json({ error: "Topic and length are required." });
    }

    // Extract topic and length from the request body
    const { topic, length } = req.body;
    try {
        const { topic, length } = req.body;

        // Validate input
        if (!topic || !length) {
            return res.status(400).json({ error: "Topic and length are required." });
        }

        // Call the Gemini API to generate the article
        const response = await openai.chat.completions.create({
            model: "gemini-2.0-flash",
            messages: [
                {
                    role: "user",
                    content: `Generate an article on the topic "${topic}" with approximately ${length} words.`,
                },
            ],
            max_tokens: length * 5, // Adjust based on average words per token
            temperature: 0.7, // Adjust for creativity
        });

        // Return the generated article
        return res.status(200).json({ article: response.choices[0].message.content });
    } 
        catch (error) {
        console.error("Error generating article:", error);
        return res.status(500).json({ error: "Failed to generate article." });
    }
}


export const generateImage = async (req, res) => {
  console.log("Generating image with request body:", req.body);
    // Ensure the request body contains the necessary fields
    if (!req.body || !req.body.topic) {
        return res.status(400).json({ error: "Topic is required." });
    }

    // Extract topic and length from the request body
    const { topic } = req.body;
    try {
        const { topic } = req.body;

        // Validate input
        if (!topic) {
            return res.status(400).json({ error: "Topic is required." });
        }

        // Call the Gemini API to generate the article
        const response = await openai.images.generate({
            model: "imagen-3.0-generate-002",
            prompt: `Generate an image on the topic "${topic}".`,
            // Adjust the parameters as needed for your use case
            size: "1024x1024", // Specify the desired image size
            response_format: "b64_json",
            n: 1 // Specify the number of images to generate
        });
  console.log(response.data);

        // If the response contains an image URL, return it
        if (!response || !response.data || !response.data.image) {
            return res.status(500).json({ error: "Failed to generate image." });
        }
        console.log("Generated Image Data:", response.data.image);
        console.log("Generated Image URL:", response.data.image.url);
        console.log("Generated Image Base64:", response.data.image.b64_json);

        // Set the image content in the response
        res.status(200).json({ image: response.data.image.b64_json || response.data.image.url || ''  });
        // If the response contains a base64 image, return it
        if (response.data.image.b64_json) {
            return res.status(200).json({ image: response.data.image.b64_json });
        }

        // If the response contains a URL, return it
        if (response.data.image.url) {
            return res.status(200).json({ image: response.data.image.url });
        }

        // If no image is generated, return an error
        return res.status(500).json({ error: "Failed to generate image." });
        // If the response contains an image, return it
        if (response.data.image) {
            return res.status(200).json({ image: response.data.image });
        }
    } 
        catch (error) {
        console.error("Error generating image:", error);
        return res.status(500).json({ error: "Failed to generate image." });
    }
}





