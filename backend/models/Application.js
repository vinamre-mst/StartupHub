const mongoose = require("mongoose");



const applicationSchema = new mongoose.Schema(

{


// person applying

user:{

type:mongoose.Schema.Types.ObjectId,

ref:"User",

required:true,

index:true

},





// startup being applied to

startup:{

type:mongoose.Schema.Types.ObjectId,

ref:"Startup",

required:true,

index:true

},






message:{

type:String,

default:""

},





status:{

type:String,

enum:[

"pending",

"accepted",

"rejected"

],

default:"pending"

}



},

{

timestamps:true

}


);





module.exports = mongoose.model(

"Application",

applicationSchema

);