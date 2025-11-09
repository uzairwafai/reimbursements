const userRepo = require("../repositories/userRepo");
const jwt = require('jsonwebtoken');

const post = async (req, res) => {
  const payload = req.body;
  const newUser = await userRepo.add(payload);
  res.status(201);
  res.send("User created");
};

const get = async (req, res) => {
  res.json(await userRepo.get());
  res.status(200);
};

const signIn = async (req, res) => {
  try{
    const user = await userRepo.get(req.body);
    if(user){
      const token = jwt.sign({userId:user._id},'secret',{});
      res.status(200).json({token: token});
    }
    else{
      res.status(401).send("Email or password incorrect")
    }
  }
  catch(err){
    res.status(500).send("Internal server error")
  }
};
module.exports = { post, get, signIn };
