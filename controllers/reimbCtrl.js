const reimbRepo = require("../repositories/reimbRepo");
const approverRepo = require("../repositories/approverRepo");

const post = async (req, res) => {
  const payload = req.body;
  // console.log(payload);
  const userId = req.userId;
  payload.requested_by = userId;
  const newReimb = await reimbRepo.add(payload);
  await approverRepo.add(payload.approver_ids, newReimb._id);
  res.status(201);
  res.send("Created");
};

const get = async (req, res) => {
  // const requesterID = req.params.id;

  const userId = req.userId;
  console.log(userId);
  const result = await reimbRepo.display(userId);
  console.log(result);
  res.status(200);
  res.json(result);
};

const getPendingOnMe = async (req, res) => {
  ///whose I am the approver and those reimbs are pending
  const userId = req.userId;
  const listOfApproversWithReimbIDs = await approverRepo.get(userId);
  // console.log(listOfApproversWithReimbIDs);
  //   console.log(listOfApproversWithReimbIDs);
  reimbIds = [];
  for (let i = 0; i < listOfApproversWithReimbIDs.length; i++) {
    reimbIds.push(listOfApproversWithReimbIDs[i].reimbursement);
  }
  console.log(reimbIds);
  const reimbursements = await reimbRepo.getByReimbIds(reimbIds);
  let result = {};
  for (const rb of reimbursements) {
    if (rb.status == "pending") {
      result[rb.id] = rb;
    }
  }
  // console.log(result)
  res.status(200).json(result);
};

const updateReimbStatus = async (req, res) => {
  const userId = req.userId;
  console.log(userId);
  const reimbId = req.params.reimbid;
  const payload = req.body;
  console.log(reimbId);
  const reimbStatusToBeUpdatedforCurrentRequester =
    await approverRepo.getByUserAndReimbId(userId, reimbId);
  // console.log(ReimbStatusToBeUpdatedforCurrentRequester)
  if (reimbStatusToBeUpdatedforCurrentRequester[0].status == "pending") {
    const approverSelectionRequest = req.body.status;
    if (approverSelectionRequest == "approved") {
      console.log(reimbStatusToBeUpdatedforCurrentRequester[0].status);
      //   reimbStatusToBeUpdatedforCurrentRequester[0].status = req.body.status;
      //   console.log(reimbStatusToBeUpdatedforCurrentRequester[0].status);
      await approverRepo.patch(
        reimbStatusToBeUpdatedforCurrentRequester[0]._id,
        payload
      );
      const reimbForAllApprovers = await approverRepo.getByPendingReimbId(
        reimbId
      ); // list of approvers with status of this reimbursement
      if (!reimbForAllApprovers.length) {
        await reimbRepo.patch(
          reimbStatusToBeUpdatedforCurrentRequester[0].reimbursement,
          payload
        );
        res.status(204).send();
      }
      res.status(204).send();
    } else if (approverSelectionRequest == "rejected") {
      await approverRepo.patch(
        reimbStatusToBeUpdatedforCurrentRequester[0]._id,
        payload
      );
      const reimbursement = await reimbRepo.getByReimbIds(reimbId);
      await reimbRepo.patch(reimbursement[0]._id, payload);
      res.status(204).send();
    } else if (approverSelectionRequest == "sent back") {
      await approverRepo.patch(
        reimbStatusToBeUpdatedforCurrentRequester[0]._id,
        payload
      );
      await reimbRepo.patch(
        reimbStatusToBeUpdatedforCurrentRequester[0].reimbursement,
        payload
      );
      res.status(204).send("resubmitted");
    } else {
      res.status(401).send("Status can be approved or rejected only");
    }
  } else {
    res.status(401).send("Enter correct status");
  }
};

const resubmit = async (req, res) => {
  const userId = req.userId; // will be the requester
  // console.log(userId)
  const reimbId = req.params.reimbid;
  const payload = req.body;
  payload.status = "pending";
  payload.notes = "";
  // console.log(reimbId)
  const reimbToBeResubmitted = await reimbRepo.getByReimbIds(reimbId);
  // console.log(ReimbStatusToBeUpdatedforCurrentRequester)
  if (reimbToBeResubmitted[0].status == "sent back") {
    const newReimb = await reimbRepo.resubmit(reimbId, payload);
    await approverRepo.patch(payload.approver_ids, { status: payload.status });
    res.status(201);
    res.send("Resubmitted");
  } else {
    res.status(401).send("Only sent back requests can be resubmitted");
  }
};

module.exports = { post, get, getPendingOnMe, updateReimbStatus, resubmit };
