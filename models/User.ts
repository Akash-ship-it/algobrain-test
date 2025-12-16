import mongoose, { Schema, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  isPremium: boolean;
  payments: mongoose.Types.ObjectId[];
  createdAt: Date;
  passwordUpdatedAt: Date;
  refreshToken?: string;
  resetPasswordToken?: string;
  resetPasswordExpires?: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
  },
  name: {
    type: String,
    required: true,
    trim: true,
  },
  isPremium: {
    type: Boolean,
    default: false,
  },
  payments: [{
    type: Schema.Types.ObjectId,
    ref: 'Payment',
  }],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  passwordUpdatedAt: {
    type: Date,
    default: Date.now,
  },
  refreshToken: String,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
});

// ✅ FIXED: Remove next() when using async/await
UserSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  
  this.password = await bcrypt.hash(this.password, 12);
  this.passwordUpdatedAt = new Date();
});

UserSchema.methods.comparePassword = async function(candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);