const { asyncHandler } = require("../utils/asyncHandler");

exports.regestrationController= asyncHandler((req,res)=>{    
    res.send(req.body)
})
exports.loginController= (req,res)=>{
    res.send("login done")
};


