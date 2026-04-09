const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  email: { type: String, unique: true },
  password: String,
  city: {
  type: String,
  default: "Chennai"
}

});

module.exports = mongoose.model("User", UserSchema);
