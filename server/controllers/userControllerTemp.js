import User from "../models/user.js";
export const loginUser = async (req,res)=>{
  try{

    const {email,password} = req.body;

    const user = await User.findOne({email});

    if(!user){
      return res.status(400).json({message:"User not found"});
    }

    if(user.password !== password){
      return res.status(400).json({message:"Invalid password"});
    }

    res.json({message:"Login successful",user});

  }catch(error){
    res.status(500).json({error:error.message});
  }
};

// REGISTER USER (POST)
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const user = new User({
      name,
      email,
      password
    });

    await user.save();

    res.json({ message: "User Registered Successfully", user });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// GET ALL USERS (GET)
export const getUsers = async (req, res) => {
  try {

    const users = await User.find();

    res.json(users);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// UPDATE USER (PUT)
export const updateUser = async (req, res) => {
  try {

    const { id } = req.params;
    const { name, email, password } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      id,
      { name, email, password },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User updated successfully",
      user: updatedUser
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// DELETE USER (DELETE)
export const deleteUser = async (req, res) => {
  try {

    const { id } = req.params;

    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "User deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};