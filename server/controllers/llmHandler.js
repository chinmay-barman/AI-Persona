const Groq = require('groq-sdk');

const ai = new Groq({
    apiKey:process.env.LLM_API_KEY
});

const {systemPrompt} = require('../config/systemInstructions.js');

const callLLM = async (req,res)=>{
    try{
        const response = await ai.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [
                {
                    role: "system",
                    content: systemPrompt
                },
                {
                    role: "user",
                    content: req.body.message
                }
            ]
        });
        const reply = response.choices[0].message.content;
        res.json({reply});
    }

    catch(error){
        res.json({response: error.message});
    }
}

module.exports = {callLLM}