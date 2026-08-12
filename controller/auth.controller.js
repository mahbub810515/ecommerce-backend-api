exports.regestrationController= (req,res)=>{
    let {name,email,password}=req.body;
    res.send(`name:${name} email:${email} pass:${password}`)
    console.log(req.body)
};
exports.loginController= (req,res)=>{
    res.send("login done")
};


