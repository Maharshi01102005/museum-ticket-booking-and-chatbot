# 🤖 Museum Chatbot Assistant Guide

## Overview

The Museum Chatbot Assistant is an intelligent AI-powered chat system integrated into the customer dashboard. It provides real-time answers to museum-related questions, helps with ticket bookings, payment information, and museum facilities - all based on actual data from the backend database.

---

## Features

### 1. **Real-Time Data Integration**
- Answers are generated based on live database data
- Access to actual booking statistics
- User's personal booking history
- Current museum information

### 2. **Smart Question Understanding**
The chatbot understands and responds to:
- **Ticket Information**: Prices, types, inclusions
- **Booking Queries**: How to book, availability, date selection
- **Payment Methods**: UPI, Credit Card, Debit Card, Cash
- **Museum Hours**: Operating times, holidays, location
- **Facilities**: Amenities, accessibility, services offered
- **Exhibitions**: Current collections and displays
- **Cancellations & Refunds**: Policy details
- **User Bookings**: Personal reservation status

### 3. **Interactive Features**
- Quick booking buttons (Adult, Child, Senior, Family)
- Quick payment method buttons
- Chat message history
- Loading indicators
- Error handling with graceful fallbacks
- Resizable chat panel (compact & maximized modes)

---

## How to Use

### Starting the Chatbot

1. Click the **Robot Icon** (bottom right corner)
2. The chat panel opens with a welcome message
3. Start typing your question or use quick action buttons

### Asking Questions

#### Example 1: Check Ticket Prices
```
User: "How much does an adult ticket cost?"
Chatbot: Shows detailed pricing for adult tickets including inclusions
```

#### Example 2: Book Tickets
```
User: "I want to book family tickets"
Chatbot: Provides family package details and assists with booking
```

#### Example 3: Payment Options
```
User: "What payment methods do you accept?"
Chatbot: Lists all payment options with descriptions
```

#### Example 4: Museum Hours
```
User: "When does the museum open?"
Chatbot: Shows operating hours and contact information
```

#### Example 5: Check Your Bookings
```
User: "What is my booking status?"
Chatbot: Shows your latest booking details from the database
```

---

## Chat Commands

### Ticket-Related
- "I want to book tickets"
- "Show me ticket prices"
- "What's the adult ticket price?"
- "Child ticket information"
- "Senior ticket details"
- "Family package"

### Payment-Related
- "Payment options"
- "How do I pay with UPI?"
- "Credit card payment"
- "Can I pay cash?"
- "Is it secure?"

### Museum Information
- "When are you open?"
- "Museum hours"
- "What facilities do you have?"
- "Tell me about exhibitions"
- "Museum location"
- "Contact information"

### Personal Bookings
- "Show my bookings"
- "My booking status"
- "My tickets"
- "Can I cancel?"

### Help Commands
- "Hello" / "Hi"
- "Help"
- "What can you do?"
- "Assistance"

---

## Quick Action Buttons

### Ticket Booking Buttons
- 🎫 **Book Adult** - Start adult ticket booking
- 👶 **Book Child** - Start child ticket booking  
- 👴 **Book Senior** - Start senior ticket booking
- 👨‍👩‍👧 **Book Family** - Start family package booking

### Payment Help Buttons
- 📱 **UPI Payment** - Learn about UPI payment process
- 💳 **Card Payment** - Learn about card payment process

---

## API Integration

### Backend Endpoint
```
POST /api/chatbot
Content-Type: application/json

Request Body:
{
    "message": "Your question here",
    "userEmail": "user@example.com"  // Optional
}

Response:
{
    "success": true,
    "message": "Bot's response here",
    "timestamp": "2026-04-16T10:30:00.000Z"
}
```

### Data Sources Used
The chatbot accesses:
1. **Knowledge Base** - Museum info, tickets, policies
2. **User Bookings** - User's personal reservation history
3. **Database Statistics** - Total bookings, revenue, confirmations
4. **Business Information** - Hours, contact, facilities, exhibitions

---

## Knowledge Base Content

### Ticket Types & Prices
- **Adult**: ₹1,670 (Full day access) - Age 13+
- **Child**: ₹835 (Kid-friendly experience) - Under 12
- **Senior**: ₹1,252.50 (Priority entry) - Age 65+
- **Family**: ₹4,175 (Group rate) - 2 adults + 3 children

### Museum Information
- **Hours**: Tuesday - Sunday, 9:00 AM - 6:00 PM
- **Closed**: Monday
- **Address**: 123 Museum Street, City Center
- **Phone**: +91-XXXXX-XXXXX
- **Email**: info@museum.com

### Facilities
✓ Free Parking
✓ Audio Guides Available
✓ Wheelchair Accessible
✓ Cafeteria
✓ Gift Shop
✓ Restrooms
✓ First Aid
✓ WiFi Available

### Current Exhibitions
1. Ancient Egypt Collection
2. Modern Art Gallery
3. Interactive Technology Zone
4. Natural History Section
5. Cultural Heritage Wing

### Payment Methods
- 📱 **UPI**: Google Pay, PhonePe, Paytm, BHIM
- 💳 **Card**: Visa, Mastercard, RuPay, Amex
- 💰 **Cash**: At museum counter
- 🏦 **Net Banking**: All major Indian banks

---

## Chat Features

### Message Formatting
The chatbot supports:
- **Bold text**: `**Your text**`
- **Line breaks**: Multiple lines respected
- **Emojis**: Used for visual clarity
- **Numbered lists**: For step-by-step instructions

### Chat Panel Controls
- **Expand/Collapse**: Click the expand icon to maximize
- **Close**: Click the X button to hide
- **Message History**: Scroll to see previous messages
- **Enter Key**: Send message with Enter

### Error Handling
- Network errors show a warning message
- Server unavailability shows fallback response
- Invalid requests handled gracefully
- Loading indicators prevent confusion

---

## Example Conversations

### Conversation 1: New Customer Booking
```
🤖 Bot: Hello! Welcome to Museum Booking Assistant!
       I'm here to help you with booking, payments, and museum info.

👤 User: I want to book tickets for this weekend

🤖 Bot: Great! I can help you book. We offer:
       • Adult (₹1,670) - 13+ years
       • Child (₹835) - Under 12
       • Senior (₹1,252.50) - 65+ years  
       • Family (₹4,175) - 2 adults + 3 children
       
       Which ticket type interests you?

👤 User: Family package for 4 people on Saturday

🤖 Bot: Perfect! Family Package includes up to 2 adults and 3 children.
       Click "Book Family Package" to proceed.
```

### Conversation 2: Payment Information
```
👤 User: What payment methods do you accept?

🤖 Bot: 💳 Payment Methods Available:
       
       📱 UPI (Google Pay, PhonePe, Paytm)
       💳 Credit Card (Visa, Mastercard, RuPay)
       💳 Debit Card
       💰 Cash at Museum Counter
       
       All payments are secure and instant.
       UPI payments include a QR code for easy scanning.

👤 User: Can I pay with UPI?

🤖 Bot: UPI Payment is quick and easy!
       
       📱 UPI Options:
       • Google Pay (GPay)
       • PhonePe
       • Paytm
       • BHIM
       
       How to Pay:
       1. Select UPI as payment method
       2. Enter your UPI ID
       3. Verify amount
       4. Approve payment on your phone
       5. Get instant confirmation
```

### Conversation 3: Checking Booking Status
```
👤 User: What's my booking status?

🤖 Bot: 📋 Your Latest Booking:
       
       🎫 Type: Adult Ticket
       👥 Quantity: 2
       📅 Date: April 20, 2026
       🕐 Time: 10:00 AM
       💰 Amount: ₹3,340.00
       ✅ Status: Confirmed
```

---

## Technical Details

### Architecture
```
Customer Browser
    ↓
chatbot UI (customer-dashboard.html)
    ↓
fetch() API Call to POST /api/chatbot
    ↓
server.js (Express backend)
    ↓
generateChatbotResponse() (chatbot.js)
    ↓
knowledgeBase + Database data
    ↓
Intelligent response generation
    ↓
JSON response back to frontend
    ↓
Display in chat panel
```

### Files Involved
- **Frontend**: `customer-dashboard.html` - Chat UI and logic
- **Backend**: `server.js` - Chatbot endpoint handler
- **Knowledge Base**: `chatbot.js` - Response generation engine
- **Database**: `database.js` - User booking data access

### API Response Format
```javascript
{
    "success": true,
    "message": "Response text with **formatting**",
    "timestamp": "2026-04-16T10:30:00.000Z"
}
```

---

## Troubleshooting

### Chatbot Not Responding
**Problem**: Chat appears but no response to messages
**Solutions**:
1. Check if server is running: `npm start`
2. Verify API_URL in customer-dashboard.html
3. Check browser console for errors (F12)
4. Reload the page

### Slow Responses
**Problem**: Bot takes a long time to respond
**Solutions**:
1. Check internet connection
2. Check server performance
3. Check database for large query results
4. Verify server is not under heavy load

### Chatbot Not Available
**Problem**: Chat button doesn't appear
**Solutions**:
1. Refresh the page
2. Clear browser cache (Ctrl+Shift+Delete)
3. Check JavaScript is enabled
4. Check for console errors

### Incorrect Information
**Problem**: Chatbot provides wrong information
**Solutions**:
1. Update knowledge base in `chatbot.js`
2. Verify database contains correct data
3. Check API endpoint is returning correct data
4. Restart server after changes

---

## Customization

### Updating Ticket Prices
Edit `chatbot.js`:
```javascript
const knowledgeBase = {
    tickets: {
        adult: {
            price: 20,  // USD
            priceINR: 1670,  // update this
            name: "Adult General Admission"
        }
    }
};
```

### Adding New Exhibition
Edit `chatbot.js`:
```javascript
exhibitions: [
    "Your new exhibition name",
    // ... existing exhibitions
]
```

### Changing Museum Hours
Edit `chatbot.js`:
```javascript
museum: {
    hours: "9:00 AM - 6:00 PM (Your new hours)"
}
```

### Extending Knowledge Base
Add to `generateChatbotResponse()` function:
```javascript
else if (message.includes("your keyword")) {
    response = "Your custom response here";
}
```

---

## Best Practices

1. **Keep Questions Conversational**: "How much for adults?" works better than "PRICE ADULT"
2. **Use Quick Buttons**: Click quick action buttons for faster booking
3. **Check Availability**: Ask chatbot before booking dates
4. **Read Error Messages**: They provide helpful hints
5. **Refresh for Updates**: Reload page if data seems outdated

---

## Future Enhancements

Planned features:
- ✅ Multi-language support
- ✅ Sentiment analysis
- ✅ Booking confirmation via chatbot
- ✅ Payment processing in chat
- ✅ Email receipt generation
- ✅ 24/7 human agent handoff
- ✅ Chat history export
- ✅ Mobile app integration

---

## Support

For chatbot issues or features:
1. Check this guide first
2. Review troubleshooting section
3. Check browser console (F12)
4. Contact museum support
5. Email: chatbot-support@museum.com

---

**Last Updated**: April 16, 2026
**Version**: 1.0
**Status**: Production Ready ✅
