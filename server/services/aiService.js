const axios = require('axios');
require('dotenv').config();

class AIService {
    constructor() {
        this.HF_API_KEY = process.env.HF_API_KEY;
        this.BASE_URL = 'https://api-inference.huggingface.co/models';
    }

    async categorizeExpense(description) {
        try {
            // Custom logic to determine expense category based on description
            const lowerDesc = description.toLowerCase();
            
            // Food & Dining
            if (lowerDesc.includes('food') || lowerDesc.includes('restaurant') || 
                lowerDesc.includes('grocery') || lowerDesc.includes('coffee') ||
                lowerDesc.includes('lunch') || lowerDesc.includes('dinner') ||
                lowerDesc.includes('meal') || lowerDesc.includes('eat')) {
                return 'Food & Dining';
            }
            
            // Transportation
            else if (lowerDesc.includes('uber') || lowerDesc.includes('taxi') || 
                     lowerDesc.includes('gas') || lowerDesc.includes('fuel') ||
                     lowerDesc.includes('transport') || lowerDesc.includes('bus') ||
                     lowerDesc.includes('train') || lowerDesc.includes('flight')) {
                return 'Transportation';
            }
            
            // Shopping
            else if (lowerDesc.includes('amazon') || lowerDesc.includes('shopping') ||
                     lowerDesc.includes('clothes') || lowerDesc.includes('shoes') ||
                     lowerDesc.includes('purchase') || lowerDesc.includes('buy')) {
                return 'Shopping';
            }
            
            // Entertainment
            else if (lowerDesc.includes('netflix') || lowerDesc.includes('movie') ||
                     lowerDesc.includes('concert') || lowerDesc.includes('entertainment') ||
                     lowerDesc.includes('game') || lowerDesc.includes('subscription')) {
                return 'Entertainment';
            }
            
            // Bills & Utilities
            else if (lowerDesc.includes('electric') || lowerDesc.includes('water') ||
                     lowerDesc.includes('rent') || lowerDesc.includes('internet') ||
                     lowerDesc.includes('phone') || lowerDesc.includes('insurance') ||
                     lowerDesc.includes('bill') || lowerDesc.includes('utility')) {
                return 'Bills & Utilities';
            }
            
            // Health & Fitness
            else if (lowerDesc.includes('doctor') || lowerDesc.includes('hospital') ||
                     lowerDesc.includes('medicine') || lowerDesc.includes('gym') ||
                     lowerDesc.includes('health') || lowerDesc.includes('fitness')) {
                return 'Health & Fitness';
            }
            
            // Travel
            else if (lowerDesc.includes('hotel') || lowerDesc.includes('travel') ||
                     lowerDesc.includes('vacation') || lowerDesc.includes('trip')) {
                return 'Travel';
            }
            
            // Education
            else if (lowerDesc.includes('course') || lowerDesc.includes('education') ||
                     lowerDesc.includes('school') || lowerDesc.includes('university') ||
                     lowerDesc.includes('book') || lowerDesc.includes('tuition')) {
                return 'Education';
            }
            
            // Default category
            else {
                return 'Other';
            }
            
        } catch (error) {
            console.error('AI categorization failed:', error.message);
            return 'Other'; // Fallback category
        }
    }

    async getSpendingInsights(expenses) {
        try {
            // Simple spending analysis
            const categories = {};
            let total = 0;
            
            expenses.forEach(expense => {
                const category = expense.category || 'Other';
                if (!categories[category]) {
                    categories[category] = 0;
                }
                categories[category] += expense.amount;
                total += expense.amount;
            });
            
            // Find highest spending category
            let highestCategory = 'Other';
            let highestAmount = 0;
            
            Object.keys(categories).forEach(category => {
                if (categories[category] > highestAmount) {
                    highestAmount = categories[category];
                    highestCategory = category;
                }
            });
            
            return {
                highestSpendingCategory: highestCategory,
                highestSpendingAmount: highestAmount,
                totalSpent: total,
                categoryBreakdown: categories,
                insights: this.generateInsights(categories, total)
            };
            
        } catch (error) {
            console.error('Spending insights failed:', error.message);
            return {
                highestSpendingCategory: 'Other',
                highestSpendingAmount: 0,
                totalSpent: 0,
                categoryBreakdown: {},
                insights: ['Not enough data for insights yet.']
            };
        }
    }

    generateInsights(categories, total) {
        const insights = [];
        
        if (total > 0) {
            // Check for high spending categories
            Object.keys(categories).forEach(category => {
                const percentage = (categories[category] / total) * 100;
                if (percentage > 30) {
                    insights.push(`You're spending ${percentage.toFixed(1)}% on ${category}. Consider if this aligns with your budget goals.`);
                }
            });
            
            // General insights
            if (Object.keys(categories).length > 5) {
                insights.push("You have diverse spending across many categories. Good balance!");
            }
            
            if (insights.length === 0) {
                insights.push("Your spending looks balanced across categories.");
            }
        }
        
        return insights;
    }
}

module.exports = new AIService();
