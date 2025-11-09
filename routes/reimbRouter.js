const express = require("express");
const router = express.Router();
const reimbCtrl = require("../controllers/reimbCtrl");

router.post("/reimbursement", reimbCtrl.post);
router.get("/reimbursement",reimbCtrl.get);
router.get("/reimbursementpendingonme",reimbCtrl.getPendingOnMe);
router.patch('/reimbursement/update/:reimbid',reimbCtrl.updateReimbStatus);// used for both approve and reject


module.exports = router;
