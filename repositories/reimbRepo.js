const Reimbursement = require('../model/reimb');
// const User = require('../model/user');

const add =  (payload) => {
    const reimb = new Reimbursement(payload);
    return reimb.save();
};

const display = (id) =>{
    // const user = User.getByID({_id:id})
    return Reimbursement.find({requested_by : id});
}

const getByReimbIds = (reimbIds) =>{
    return  Reimbursement.find({ _id: { $in: reimbIds } });
}

const patch = (id, payload) => {
    const updateReq = { $set: {} };
    delete payload._id;
  
    for (let key in payload) {
        updateReq.$set[key] = payload[key];
    }
  
    return Reimbursement.findByIdAndUpdate(id, updateReq);
  };

  const resubmit = (id,payload)=>{
    return Reimbursement.findByIdAndUpdate(id, payload)
  }

module.exports = {
    add,display,getByReimbIds,patch,resubmit
};