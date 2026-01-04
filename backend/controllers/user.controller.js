import User from "../models/user.model.js"

// export const createUser = async(req,res) => {
//   let body = req.body;
//   let user = new User();
//   user.name = body.name;
//   user.email = body.email;
//   user.age = body.age;

//   await user.save();
//   res.send(user);
// }



// export const getUser = async(req,res) => {
//   let users = await User.find();

//   let result = [];

//   for(let i = 0; i<users.length;i++){
//     result[i] = users[i]
//   }
//   res.send(result)
// }

// export const updateUser = async (req,res) => {
//   let id = req.params.id;
//   let body = req.body;

//   let user = await User.findById(id);
//   if(user !== nul){
//     if(body.name !== undefined){
//       user.name = body.name; 
//     }
//     if(body.email !== undefined){
//       user.email = body.name
//     }
//     if(user.age !== undefined){
//       user.age = body.age
//     }
//     await user.save();
//     res.send(user);
// }

// else{
//   console.log('User not found');
  
// }
// }

// export const deleteUser = async (req,res) => {
//   let id = req.params.id;

//   let user = await User.findById(id);

//   if(user !== null){
//     await user.deleteOne();
//     res.send("User Deletd")
//   }
//   else{
//     res.send("User not found")
//   }
// }




/* ================= CREATE ================= */
/* Supports SINGLE & MULTIPLE users */
export const createUser = async (req, res) => {
  try {
    let body = req.body;
    let result = [];

    let lastUser = await User.findOne().sort({ userId: -1 });
    let nextId = lastUser && !isNaN(lastUser.userId)
      ? lastUser.userId + 1
      : 1;

    if (body instanceof Array) {
      for (let i = 0; i < body.length; i++) {
        let user = new User();
        user.userId = nextId;
        user.name = body[i].name;
        user.email = body[i].email;
        user.age = body[i].age;

        await user.save();
        result[result.length] = user;
        nextId++;
      }
      return res.send(result);
    }

    let user = new User();
    user.userId = nextId;
    user.name = body.name;
    user.email = body.email;
    user.age = body.age;

    await user.save();
    res.send(user);

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  }
};




/* ================= READ ================= */
export const getUser = async (req, res) => {
  let users = await User.find();
  let result = [];

  for (let i = 0; i < users.length; i++) {
    result[i] = users[i];
  }

  res.send(result);
};


/* ================= UPDATE ================= */
export const updateUser = async (req, res) => {
  try {
    let id = req.params.id;
    let body = req.body;

    let user = await User.findById(id);

    if (!user) {
      return res.status(404).send("User not found");
    }

    if (body.name !== undefined) user.name = body.name;
    if (body.email !== undefined) user.email = body.email;
    if (body.age !== undefined) user.age = body.age;

    await user.save();
    res.send(user);

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  }
};



/* ================= DELETE ================= */
export const deleteUser = async (req, res) => {
  try {
    let id = req.params.id;

    let user = await User.findById(id);

    if (!user) {
      return res.status(404).send("User not found");
    }

    await user.deleteOne();
    res.send("User deleted");

  } catch (error) {
    console.error(error.message);
    res.status(500).send("Internal Server Error");
  }
};

