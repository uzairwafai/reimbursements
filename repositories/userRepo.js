const User = require('../model/user');


const add = function (payload) {
    const user = new User(payload);
    return user.save();
};
const get = (body) => {
    return User.findOne({email: body.email,password: body.password});
};


module.exports = {
    add,
    get,
};