var mongoose = require("mongoose");

let wishDetailsCollectionObj = {
    name : String,
    city : String,
    message : String,
    latitude: Number,
    longitude : Number,
    picpath : String,
    emoji : String
};
var ver = { 
    versionKey : false
};

var schema = new mongoose.Schema(wishDetailsCollectionObj, ver);
var wishDetailsCollectionObjref = mongoose.model("wishCollection2025", schema);

module.exports = wishDetailsCollectionObjref;