const express = require("express");
const { regestrationController, loginController } = require("../../controller/auth.controller");

const router = express.Router();
http://localhost:8080/api/auth/registration
router.post("/registration",regestrationController)
http://localhost:8080/api/v1/auth/login
router.get("/login",loginController)


module.exports=router;