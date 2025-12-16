import mongooose from "mongoose";

const UserSchema = new mongooose.Schema({
  username: {
    type: String,   
    required: true,
   
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
   
  },
    password: {
    type: String,
    required: true,
    minlength: 6,
  },
});
export default mongooose.model("User", UserSchema);