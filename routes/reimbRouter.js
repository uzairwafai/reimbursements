const express = require("express");
const router = express.Router();
const reimbCtrl = require("../controllers/reimbCtrl");

router.post("/reimbursement", reimbCtrl.post);
router.get("/reimbursement",reimbCtrl.get);
router.get("/reimbursementpendingonme",reimbCtrl.getPendingOnMe);
router.patch('/reimbursement/submit/:reimbid',reimbCtrl.updateReimbStatus);// used for both approve and reject
router.put('/reimbursement/resubmit/:reimbid',reimbCtrl.resubmit);// used for resubmitting the sent back request

module.exports = router;
