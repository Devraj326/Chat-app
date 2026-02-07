import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    senderId:{
        type: mongoose.Schema.Types.ObjectId,
        ref : "User",
        required: true
    },
    receiverId:{
        type: mongoose.Schema.Types.ObjectId,
        ref : "User",
        required: true
    },
    message:{
        type: String,
        required: true
    },
    messageType: {
        type: String,
        enum: ['text', 'image', 'gif', 'file'],
        default: 'text'
    },
    attachment: {
        url: { type: String, default: '' },
        filename: { type: String, default: '' },
        size: { type: Number, default: 0 }
    },
    reactions: [{
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        emoji: {
            type: String,
            required: true
        }
    }],
    isEdited: {
        type: Boolean,
        default: false
    },
    editedAt: {
        type: Date
    }
},{timestamps:true});

const Message = mongoose.model("Message", messageSchema);

export default Message;