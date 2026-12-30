import mongoose, { Schema } from 'mongoose';

const blueprintSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    createdAt: { type: String, required: true },
    updatedAt: { type: String, required: true },
    status: {
      type: String,
      enum: ['New', 'Reviewed', 'Qualified', 'Proposal Sent'],
      default: 'New',
      index: true,
    },
    currencyPreference: { type: String, enum: ['USD', 'INR'], default: 'USD' },
    lead: {
      fullName: { type: String, required: true },
      email: { type: String, required: true },
      company: { type: String, default: '' },
      industry: { type: String, required: true },
      message: { type: String, default: '' },
    },
    scope: {
      pillarId: { type: String, required: true },
      moduleIds: { type: [String], default: [] },
      tierId: { type: String, required: true },
      paceId: { type: String, required: true },
    },
    estimate: { type: Schema.Types.Mixed, required: true },
    qualification: {
      score: { type: Number, required: true },
      grade: { type: String, enum: ['Hot', 'Warm', 'Exploratory'], required: true },
      factors: { type: [String], default: [] },
    },
    internalNote: { type: String, default: '' },
  },
  { collection: 'blueprints', versionKey: false },
);

const contactSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    company: { type: String, default: '' },
    topic: { type: String, required: true },
    message: { type: String, required: true },
    createdAt: { type: String, required: true },
  },
  { collection: 'contacts', versionKey: false },
);

const applicationSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    roleTitle: { type: String, required: true },
    track: { type: String, required: true },
    portfolioUrl: { type: String, default: '' },
    note: { type: String, default: '' },
    createdAt: { type: String, required: true },
  },
  { collection: 'applications', versionKey: false },
);

const newsletterSchema = new Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    subscribedAt: { type: String, required: true },
  },
  { collection: 'newsletter', versionKey: false },
);

export const BlueprintModel =
  mongoose.models.Blueprint ?? mongoose.model('Blueprint', blueprintSchema);
export const ContactModel =
  mongoose.models.Contact ?? mongoose.model('Contact', contactSchema);
export const ApplicationModel =
  mongoose.models.Application ?? mongoose.model('Application', applicationSchema);
export const NewsletterModel =
  mongoose.models.Newsletter ?? mongoose.model('Newsletter', newsletterSchema);
