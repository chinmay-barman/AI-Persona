const express = require("express");
const app = express();

const cors = require('cors');

app.use(express.json());
app.use(cors());

require("dotenv").config();
const {callLLM} = require('./controllers/llmHandler');

//Testing
app.get('/',(req,res)=>{
    res.json({message:"Server is running Successfully!"})
});

app.post('/api/chat',callLLM);

app.listen(process.env.PORT,()=>{
    console.log("Server is live at PORT: "+process.env.PORT)
});
