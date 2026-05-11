import mongoose from "mongoose";

const requestLogSchema = new mongoose.Schema({
    ip: { type: String, required: true },
    requestedAt: { type: Date, default: Date.now },
    method: { type: String, required: true },
    url: { type: String, required: true },
});
export default mongoose.model('RequestLog', requestLogSchema);