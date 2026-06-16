import mongoose from "mongoose";

// Mirrors the bot's user document (src/utils/user.py DEFAULT_USER).
// _id is the Discord user ID stored as a string. The site only reads.
const UserSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    pets: { type: Number, default: 0 },
    beans: { type: Number, default: 0 },
    goldenBeans: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    highestStreak: { type: Number, default: 0 },
    prestiges: { type: Number, default: 0 },
    totalBeansEarned: { type: Number, default: 0 },
    generatorRate: { type: Number, default: 0 },
    achievements: { type: [String], default: [] },
    inventory: { type: Object, default: {} },
    permanentUpgrades: { type: Object, default: {} },
  },
  { collection: "users", strict: false, _id: false }
);

export const User =
  mongoose.models.User || mongoose.model("User", UserSchema);
