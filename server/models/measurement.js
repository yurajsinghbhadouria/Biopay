const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const measurementSchema = new Schema({
  userId: { type: mongoose.Schema.ObjectId, ref: 'User', required: true},
  date: {type: Date,required: true},
  bimetric: {type: Number,required: true}
});

module.exports = mongoose.model('Measurement', measurementSchema);
