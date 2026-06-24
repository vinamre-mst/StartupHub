const mongoose = require("mongoose");


const startupSchema = new mongoose.Schema(

{

name: {

type:String,

required:true

},


category: {

type:String,

required:true,

index:true

},


description: {

type:String,

required:true

},


skills: {

type:[String],

required:true

},


founder: {

type:mongoose.Schema.Types.ObjectId,

ref:"User",

required:true,

index:true

}

},

{

timestamps:true

}

);



module.exports = mongoose.model("Startup", startupSchema);