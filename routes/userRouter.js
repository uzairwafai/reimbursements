const express = require("express");
const router = express.Router();
const userCtrl = require("../controllers/userCtrl");

router.post("/",userCtrl.post);
router.get("/",userCtrl.get);
router.post("/signin",userCtrl.signIn);

module.exports = router;
