const mongoose = require('mongoose');

function connectToDB() {
  // console.log("DEBUG MONGO_URI =", process.env.MONGO_URI);

  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error(err));
}

module.exports = connectToDB;
