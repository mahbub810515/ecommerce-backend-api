const mongose = require("mongoose");
const {Schema}=mongose;

const userSchema= new Schema({
    name:{
        type:String,
        required:[true,"name must be required"],
        trim:true,
    },
    email:{
        type:String,
        required:[true,"email must be required"],
        unique:[true,"email in exists"],
        trim:true,
    },
    password:{
        type:String,
        required:[true,"password must be requied"],
        minLength:[6,"password should be at least 6 character"],
        maxLength:[12,"password should be upto 12 character"],
    },
    phone:{
        type:Number,
        unique:[true,"phone no should be unique"],
    },
    address:{
        type:String,
        trim:true,
    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user",
        trim:true,
    }
});

module.exports = mongose.model("User",userSchema);

