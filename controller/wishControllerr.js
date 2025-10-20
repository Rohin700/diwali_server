const axios = require("axios");

var path = require("path");
var wishDetailsCollectionObjref = require("../model/wishModel");
var cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name : process.env.CLOUDINARY_CLOUD_NAME,
    api_key : process.env.CLOUDINARY_API_KEY,
    api_secret : process.env.CLOUDINARY_API_SECRET
})

async function doSaveDetails(req,resp) {
    let filenamewishpic = "";
    if (req.files && req.files.wishpic) {
        let path1 = path.join(__dirname , ".." , "uploads" , req.files.wishpic.name);
        await req.files.wishpic.mv(path1);

        await cloudinary.uploader.upload(path1).then(function(picUrlResult){
            filenamewishpic = picUrlResult.url;
            console.log("Uploaded Image URL:", filenamewishpic);
        })

        console.log("File successfully uploaded on cloud");
    }
    if(filenamewishpic === ""){
        filenamewishpic = "nopic.jpg";
    }

    req.body.picpath = filenamewishpic;

    const{latitude, longitude} = await getCoordinates(req.body.city);
    req.body.latitude = latitude;
    req.body.longitude = longitude;

    console.log(req.body);

    var wishDetailsCollectionObjrefObj = new wishDetailsCollectionObjref(req.body);

    wishDetailsCollectionObjrefObj.save().then((docu)=>{
        resp.json({status : true, msg : "Wish Uploaded Kindly Check on the map below ;)", obj : docu});
    }).catch((err)=>{
        resp.json({status : false, msg : err.message});
    })
}

async function getCoordinates(city) {
    const api_Key = process.env.OPEN_CAGE_DATE_API_KEY;
    const url = `https://api.opencagedata.com/geocode/v1/json?q=${city}&key=${api_Key}`;
    
    const resp = await axios.get(url);
    const results = resp.data.results;

    if (results.length > 0) {
        return {
            latitude: results[0].geometry.lat,
            longitude: results[0].geometry.lng,
        };
    }

    return { latitude: 20.5937, longitude: 78.9629 }; // fallback for safety purpose taken the coordinates of the center;
}

async function doFetchDetails(req, resp){
    try{
        
        let wishes = await wishDetailsCollectionObjref.find({});
        resp.json(wishes);

    }catch(err){
        resp.json(err);
    }
}

module.exports = {doSaveDetails, doFetchDetails};