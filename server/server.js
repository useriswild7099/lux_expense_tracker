const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

// Import AI service
const aiService = require('./services/aiService');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple in-memory storage for expenses
let expenses = [];

// Routes
app.get('/', (req, res) => {
    res.json({ 
        message: 'Luxury Expense Tracker API', 
        version: '1.0.0',
        status: 'running'
    });
});

app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'Expense Tracker API is running!',
        timestamp: new Date().toISOString()
    });
});

app.get('/api/expenses', (req, res) => {
    res.json(expenses);
});

app.post('/api/expenses', async (req, res) => {
    try {
        // Use AI to categorize expense if no category provided
        let category = req.body.category || 'Other';
        
        if (category === 'Other' || !req.body.category) {
            category = await aiService.categorizeExpense(req.body.description);
        }
        
        const expense = {
            id: Date.now(),
            description: req.body.description,
            amount: parseFloat(req.body.amount),
            category: category,
            date: new Date().toISOString()
        };
        
        expenses.push(expense);
        res.json(expense);
    } catch (error) {
        console.error('Error adding expense:', error);
        res.status(500).json({ error: 'Failed to add expense' });
    }
});

app.get('/api/summary', (req, res) => {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const count = expenses.length;
    
    res.json({
        totalExpenses: total,
        expenseCount: count,
        averageExpense: count > 0 ? (total / count).toFixed(2) : 0
    });
});

app.get('/api/insights', async (req, res) => {
    try {
        const insights = await aiService.getSpendingInsights(expenses);
        res.json(insights);
    } catch (error) {
        console.error('Error generating insights:', error);
        res.status(500).json({ error: 'Failed to generate insights' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
    console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});
