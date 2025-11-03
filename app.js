const express = require('express');
const app = express();
const cors = require("cors")
const doltenv = require("dotenv")
const db = require("./src/config/database")


app.use(express.json()); 

//setting up PORT number 
const PORT = process.env.PORT || 8081

//loading environment variables from .env file 
doltenv.config();

//default routes
app.get("/", (req, res) => {
    return res.json({
        success: true,
        message: "GauGyan server is up and running ...",
    });
});

app.listen(PORT, () =>{
    console.log(`App is listening at ${PORT}`);
});

// app.get("/", function (req, res){
//     res.cookie("name", "sarfaraz")
//     res.send("sarfaraz")
// })

//app.listen(3000)