const mongoose = require('mongoose');

const ProjectLogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true
  },
  description: {
    type: String,
    default: '',
    trim: true
  },
  status: {
    type: String,
    trim: true,
    default: 'Pending'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('ProjectLog', ProjectLogSchema);
