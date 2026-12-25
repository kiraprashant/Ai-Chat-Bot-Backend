import mongoose from "mongoose";

const ChatHistorySchema = new mongoose.Schema({
  UserId: {
    type: String,
    // ref: "User",
  },
  ChatId: {
    type: String,
    required: true,
    // ref: "User",
  },

  Title: {
    type: String,
    required: true,
    trim: true,
  },

  Created_At: {
    type: Date,
    default: Date.now,
  },
});

const ChatHistoryModel = mongoose.model(
  "ChatHistory",
  ChatHistorySchema
);

export default ChatHistoryModel;