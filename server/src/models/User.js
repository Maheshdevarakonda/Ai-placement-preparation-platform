const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, minlength: 6, select: false },
    googleId: String,
    avatar: String,
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    isVerified: { type: Boolean, default: false },
    profile: {
      college: String,
      branch: String,
      graduationYear: Number,
      targetCompanies: [String],
      skillLevel: { type: String, enum: ['beginner', 'intermediate', 'advanced'], default: 'beginner' },
      bio: String,
    },
    gamification: {
      xp: { type: Number, default: 0 },
      level: { type: Number, default: 1 },
      streak: { type: Number, default: 0 },
      lastActiveDate: Date,
      badges: [{ name: String, earnedAt: { type: Date, default: Date.now }, icon: String }],
      dailyChallengesCompleted: { type: Number, default: 0 },
    },
    stats: {
      atsScore: { type: Number, default: 0 },
      dsaProgress: { type: Number, default: 0 },
      interviewReadiness: { type: Number, default: 0 },
      resumeStrength: { type: Number, default: 0 },
      weeklyGoalsCompleted: { type: Number, default: 0 },
    },
    refreshToken: String,
  },
  { timestamps: true }
);

userSchema.pre('save', async function (next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.addXP = function (amount) {
  this.gamification.xp += amount;
  const newLevel = Math.floor(this.gamification.xp / 500) + 1;
  if (newLevel > this.gamification.level) {
    this.gamification.level = newLevel;
  }
  return this.save();
};

module.exports = mongoose.model('User', userSchema);
