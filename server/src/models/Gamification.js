const mongoose = require('mongoose');

const badgeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: String,
  icon: String,
  xpRequired: Number,
  criteria: String,
});

const leaderboardSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    rank: Number,
    weeklyXP: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Badge = mongoose.model('Badge', badgeSchema);
const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);

module.exports = { Badge, Leaderboard };
