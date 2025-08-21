const mongoose = require("mongoose");
const { PositionsSchema } = require("../schemas/PositionsSchema");

// Create the model
const PositionsModel = mongoose.model("position", PositionsSchema);

// Export the model properly
module.exports = { PositionsModel };
