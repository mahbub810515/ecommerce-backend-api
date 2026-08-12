const { default: mongoose } = require("mongoose")

exports.dbConfig=()=>{
    mongoose.connect(process.env.DB_URL)
    .then(()=>{
        console.log("database connected successfully");
    })
    .catch((err)=>{
        console.error(err.message)
    })
};