var express = require("express");
var app = express();

const cors = require("cors");
const fileupload = require("express-fileupload");

const mongoose = require("mongoose");
const dotenv = require("dotenv");
const env = dotenv.config();

const wishRoute = require("./route/wishRoute");

app.use(fileupload());
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cors());

let mongoDBAtlasURL = process.env.MONGO_ATLAS_URL
mongoose.connect(mongoDBAtlasURL).then(()=>{
    console.log("Atlas(Mongo db) Connected");
}).catch((err)=>{
    console.log(err.message);
})

app.listen(2001,()=>{
    console.log("Server Started at port 2001");
})

app.use("/wish", wishRoute);

app.use("/", (req,resp)=>{
    resp.send("Welcome Buddy");
    console.log("Welcome Back Sir")
})