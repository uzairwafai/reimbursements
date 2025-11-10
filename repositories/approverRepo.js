const Approver = require("../model/approver");

const add = async (approverIds, reimbID) => {
  const approvers = approverIds.map((id) => {
    let listOfApproversWithReimbID = {
      reimbursement: reimbID,
      approver: id,
    };
    return listOfApproversWithReimbID;
  });
  await Approver.insertMany(approvers);
  //   for (i = 0; i < approverIds.length; i++) {
  //     const approver = new Approver({reimbursement:reimbID,approver:approverIds[i]});
  //     approver.save();
  //   }
};

const get = (userId) => {
  return Approver.find({ approver: userId });
};

const getByUserAndReimbId = (userId, reimbId) => {
  return Approver.find({ approver: userId, reimbursement: reimbId });
};


const getByReimbId = (reimbId) => {
  return Approver.find({reimbursement: reimbId });
};
const patch = (id, payload) => {
  const updateReq = { $set: {} };
  delete payload._id;

  for (let key in payload) {
      updateReq.$set[key] = payload[key];
  }

  return Approver.updateMany( {approver : {$in:id}}, updateReq);
};

const getByPendingReimbId = (reimbId) =>{
  return  Approver.find({ reimbursement: reimbId ,status : "pending" });
}

module.exports = {
  add,
  get,
  getByUserAndReimbId,
  patch,
  getByReimbId,
  getByPendingReimbId
};
