const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// GET route - Fetch all feedback
router.get('/', async (req, res) => {
    try {
        // Retrieve all feedback from MongoDB, sorted by newest first
        const feedbacks = await Feedback.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: feedbacks.length,
            data: feedbacks
        });
    } catch (error) {
        console.error('Error fetching feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching feedback',
            error: error.message
        });
    }
});

// POST route - Create new feedback
router.post('/', async (req, res) => {
    try {
        const { name, message } = req.body;

        // Validation
        if (!name || !message) {
            return res.status(400).json({
                success: false,
                message: 'Please provide both name and message'
            });
        }

        // Create new feedback document
        const newFeedback = new Feedback({
            name,
            message
        });

        // Save to MongoDB
        const savedFeedback = await newFeedback.save();

        res.status(201).json({
            success: true,
            message: 'Feedback submitted successfully',
            data: savedFeedback
        });
    } catch (error) {
        console.error('Error saving feedback:', error);

        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: messages
            });
        }

        res.status(500).json({
            success: false,
            message: 'Error saving feedback',
            error: error.message
        });
    }
});

module.exports = router;
