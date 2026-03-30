const express = require("express");
const router = express.Router();
const Message = require("../schemas/messages");
const authHandler = require("../utils/authHandler.js.js");

// 1. GET /:userID - Lấy toàn bộ message giữa user hiện tại và userID
router.get("/:userID", authHandler.checkLogin, async (req, res) => {
    try {
        const myID = req.userId;
        const targetID = req.params.userID;

        const messages = await Message.find({
            $or: [
                { from: myID, to: targetID },
                { from: targetID, to: myID }
            ]
        }).sort({ createdAt: 1 });

        res.status(200).json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 2. POST / - Gửi tin nhắn mới
router.post("/", authHandler.checkLogin, async (req, res) => {
    try {
        const from = req.userId;
        const { to, text, file } = req.body;

        if (!to) return res.status(400).json({ error: "Receiver (to) is required" });

        let type = "text";
        let content = text;

        if (file) {
            type = "file";
            content = file; // Giả sử file là link hoặc path
        } else if (!text) {
            return res.status(400).json({ error: "Message content (text or file) is required" });
        }

        const newMessage = await Message.create({
            from,
            to,
            messageContent: {
                type,
                text: content
            }
        });

        res.status(201).json(newMessage);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// 3. GET / - Lấy message cuối cùng của mỗi user mà user hiện tại có nhắn tin cùng
router.get("/", authHandler.checkLogin, async (req, res) => {
    try {
        const myID = req.userId;

        // Tìm tất cả message liên quan đến user hiện tại
        const lastMessages = await Message.aggregate([
            {
                $match: {
                    $or: [
                        { from: new require('mongoose').Types.ObjectId(myID) },
                        { to: new require('mongoose').Types.ObjectId(myID) }
                    ]
                }
            },
            {
                $sort: { createdAt: -1 }
            },
            {
                $group: {
                    _id: {
                        $cond: [
                            { $gt: ["$from", "$to"] },
                            { from: "$from", to: "$to" },
                            { from: "$to", to: "$from" }
                        ]
                    },
                    lastMessage: { $first: "$$ROOT" }
                }
            },
            {
                $replaceRoot: { newRoot: "$lastMessage" }
            }
        ]);

        res.status(200).json(lastMessages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
