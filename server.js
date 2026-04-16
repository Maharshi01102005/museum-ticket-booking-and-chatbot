const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

const {
    initializeDatabase,
    seedInitialData,
    insertBooking,
    insertPayment,
    insertCustomer,
    insertTicket,
    insertExhibition,
    insertAnnouncement,
    getAllBookings,
    getBookingById,
    getBookingsByEmail,
    updateBookingStatus,
    deleteBooking,
    getAllPayments,
    getPaymentsByBooking,
    updatePaymentStatus,
    getAllTickets,
    getTicketById,
    getAllExhibitions,
    getAllAnnouncements,
    getCustomerByEmail,
    getAllCustomers,
    getBookingStats,
    getPaymentStats,
    getDailyStats
} = require('./database');

const { generateChatbotResponse } = require('./chatbot');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Initialize database with seed data
(async () => {
    await initializeDatabase();
    await seedInitialData();
})();

// Routes

// 1. Create a new booking and payment
app.post('/api/bookings', async (req, res) => {
    try {
        const bookingData = req.body;
        
        // Generate IDs
        const bookingId = bookingData.id || uuidv4();
        const paymentId = uuidv4();

        // Insert booking
        await insertBooking({
            ...bookingData,
            id: bookingId
        });

        // Insert payment if provided
        if (bookingData.payment) {
            await insertPayment({
                id: paymentId,
                bookingId: bookingId,
                amount: bookingData.totalPrice,
                amountINR: bookingData.totalPriceINR,
                paymentMethod: bookingData.payment.method,
                status: bookingData.payment.status || 'completed',
                transactionId: bookingData.payment.transactionId || '',
                cardLastFour: bookingData.payment.cardLastFour || '',
                upiId: bookingData.payment.upiId || 'maharshipatel01102005@okaxis',
                paymentDate: new Date().toISOString()
            });
        }

        res.status(201).json({
            success: true,
            message: 'Booking created successfully',
            bookingId: bookingId,
            paymentId: paymentId
        });
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating booking',
            error: error.message
        });
    }
});

// 2. Get all bookings (for manager)
app.get('/api/bookings', async (req, res) => {
    try {
        const bookings = await getAllBookings();
        res.status(200).json({
            success: true,
            data: bookings
        });
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching bookings',
            error: error.message
        });
    }
});

// 3. Get bookings by customer email
app.get('/api/bookings/email/:email', async (req, res) => {
    try {
        const bookings = await getBookingsByEmail(req.params.email);
        res.status(200).json({
            success: true,
            data: bookings
        });
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching bookings',
            error: error.message
        });
    }
});

// 4. Get booking by ID
app.get('/api/bookings/:id', async (req, res) => {
    try {
        const booking = await getBookingById(req.params.id);
        if (!booking) {
            return res.status(404).json({
                success: false,
                message: 'Booking not found'
            });
        }
        res.status(200).json({
            success: true,
            data: booking
        });
    } catch (error) {
        console.error('Error fetching booking:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching booking',
            error: error.message
        });
    }
});

// 5. Update booking status
app.put('/api/bookings/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        await updateBookingStatus(req.params.id, status);
        res.status(200).json({
            success: true,
            message: 'Booking status updated'
        });
    } catch (error) {
        console.error('Error updating booking:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating booking',
            error: error.message
        });
    }
});

// 6. Delete booking
app.delete('/api/bookings/:id', async (req, res) => {
    try {
        await deleteBooking(req.params.id);
        res.status(200).json({
            success: true,
            message: 'Booking deleted'
        });
    } catch (error) {
        console.error('Error deleting booking:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting booking',
            error: error.message
        });
    }
});

// 7. Get booking statistics
app.get('/api/statistics', async (req, res) => {
    try {
        const stats = await getBookingStats();
        res.status(200).json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error('Error fetching statistics:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching statistics',
            error: error.message
        });
    }
});

// 8. Record payment
app.post('/api/payments', async (req, res) => {
    try {
        const paymentData = req.body;
        const paymentId = uuidv4();

        await insertPayment({
            id: paymentId,
            bookingId: paymentData.bookingId,
            amount: paymentData.amount,
            amountINR: paymentData.amountINR,
            paymentMethod: paymentData.paymentMethod,
            status: paymentData.status || 'completed',
            transactionId: paymentData.transactionId || '',
            cardLastFour: paymentData.cardLastFour || '',
            upiId: paymentData.upiId || 'maharshipatel01102005@okaxis',
            paymentDate: new Date().toISOString()
        });

        // Update booking status to confirmed
        await updateBookingStatus(paymentData.bookingId, 'confirmed');

        res.status(201).json({
            success: true,
            message: 'Payment recorded successfully',
            paymentId: paymentId
        });
    } catch (error) {
        console.error('Error recording payment:', error);
        res.status(500).json({
            success: false,
            message: 'Error recording payment',
            error: error.message
        });
    }
});

// 9. Get all payments with booking details
app.get('/api/payments', async (req, res) => {
    try {
        const db = require('./database').db;
        const query = `
            SELECT 
                p.*,
                b.customerName,
                b.customerEmail,
                b.ticketName,
                b.visitDate,
                b.visitTime,
                b.ticketCount
            FROM payments p
            LEFT JOIN bookings b ON p.bookingId = b.id
            ORDER BY p.createdAt DESC
        `;

        db.all(query, [], (err, rows) => {
            if (err) {
                console.error('Error fetching payments:', err);
                return res.status(500).json({
                    success: false,
                    message: 'Error fetching payments',
                    error: err.message
                });
            }

            res.status(200).json({
                success: true,
                data: rows || []
            });
        });
    } catch (error) {
        console.error('Error fetching payments:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching payments',
            error: error.message
        });
    }
});

// 10. Get payment by ID
app.get('/api/payments/:id', async (req, res) => {
    try {
        const db = require('./database').db;
        const query = `
            SELECT 
                p.*,
                b.customerName,
                b.customerEmail,
                b.ticketName,
                b.visitDate,
                b.visitTime,
                b.ticketCount
            FROM payments p
            LEFT JOIN bookings b ON p.bookingId = b.id
            WHERE p.id = ?
        `;

        db.get(query, [req.params.id], (err, row) => {
            if (err) {
                console.error('Error fetching payment:', err);
                return res.status(500).json({
                    success: false,
                    message: 'Error fetching payment',
                    error: err.message
                });
            }

            if (!row) {
                return res.status(404).json({
                    success: false,
                    message: 'Payment not found'
                });
            }

            res.status(200).json({
                success: true,
                data: row
            });
        });
    } catch (error) {
        console.error('Error fetching payment:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching payment',
            error: error.message
        });
    }
});

// 11. Get payments by booking ID
app.get('/api/payments-by-booking/:bookingId', async (req, res) => {
    try {
        const db = require('./database').db;
        const query = `
            SELECT 
                p.*,
                b.customerName,
                b.customerEmail,
                b.ticketName,
                b.visitDate,
                b.visitTime,
                b.ticketCount
            FROM payments p
            LEFT JOIN bookings b ON p.bookingId = b.id
            WHERE p.bookingId = ?
            ORDER BY p.createdAt DESC
        `;

        db.all(query, [req.params.bookingId], (err, rows) => {
            if (err) {
                console.error('Error fetching payments:', err);
                return res.status(500).json({
                    success: false,
                    message: 'Error fetching payments',
                    error: err.message
                });
            }

            res.status(200).json({
                success: true,
                data: rows || []
            });
        });
    } catch (error) {
        console.error('Error fetching payments:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching payments',
            error: error.message
        });
    }
});

// 12. Chatbot endpoint
app.post('/api/chatbot', async (req, res) => {
    try {
        const { message, userEmail } = req.body;

        if (!message) {
            return res.status(400).json({
                success: false,
                error: 'Message is required'
            });
        }

        // Get user's bookings if email provided
        let userBookings = [];
        let allBookings = [];
        let stats = null;

        if (userEmail) {
            userBookings = await getBookingsByEmail(userEmail);
        }

        // Get all bookings and stats for context
        try {
            const allData = await getAllBookings();
            allBookings = allData;
            
            // Calculate statistics
            stats = {
                totalBookings: allBookings.length,
                confirmedBookings: allBookings.filter(b => b.status === 'confirmed').length,
                pendingBookings: allBookings.filter(b => b.status === 'pending').length,
                totalRevenue: allBookings.reduce((sum, b) => sum + (b.totalPriceINR || 0), 0)
            };
        } catch (err) {
            console.warn('Could not fetch booking data for stats');
        }

        // Generate chatbot response
        const response = generateChatbotResponse(message, userBookings, allBookings, stats);

        res.status(200).json({
            success: true,
            message: response,
            timestamp: new Date().toISOString()
        });

    } catch (error) {
        console.error('Chatbot error:', error);
        res.status(500).json({
            success: false,
            error: 'Error processing chatbot request',
            details: error.message
        });
    }
});

// ========== TICKETS ENDPOINTS ==========
// 14. Get all tickets
app.get('/api/tickets', async (req, res) => {
    try {
        const tickets = await getAllTickets();
        res.status(200).json({
            success: true,
            data: tickets,
            count: tickets.length
        });
    } catch (error) {
        console.error('Error fetching tickets:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// 15. Get single ticket
app.get('/api/tickets/:id', async (req, res) => {
    try {
        const ticket = await getTicketById(req.params.id);
        if (!ticket) {
            return res.status(404).json({ success: false, error: 'Ticket not found' });
        }
        res.status(200).json({ success: true, data: ticket });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ========== EXHIBITIONS ENDPOINTS ==========
// 16. Get all exhibitions
app.get('/api/exhibitions', async (req, res) => {
    try {
        const exhibitions = await getAllExhibitions();
        res.status(200).json({
            success: true,
            data: exhibitions,
            count: exhibitions.length
        });
    } catch (error) {
        console.error('Error fetching exhibitions:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// ========== ANNOUNCEMENTS ENDPOINTS ==========
// 17. Get all announcements
app.get('/api/announcements', async (req, res) => {
    try {
        const announcements = await getAllAnnouncements();
        res.status(200).json({
            success: true,
            data: announcements,
            count: announcements.length
        });
    } catch (error) {
        console.error('Error fetching announcements:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// ========== STATISTICS ENDPOINTS ==========
// 18. Get comprehensive statistics
app.get('/api/statistics', async (req, res) => {
    try {
        const bookingStats = await getBookingStats();
        const paymentStats = await getPaymentStats();
        
        res.status(200).json({
            success: true,
            data: {
                bookings: bookingStats,
                payments: paymentStats,
                summary: {
                    totalRevenue: (bookingStats.totalRevenue || 0),
                    totalBookings: (bookingStats.totalBookings || 0),
                    confirmedBookings: (bookingStats.confirmedBookings || 0),
                    totalTicketsSold: (bookingStats.totalTicketsSold || 0),
                    completedPayments: (paymentStats.completedPayments || 0)
                }
            }
        });
    } catch (error) {
        console.error('Error fetching statistics:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// 19. Get daily statistics
app.get('/api/statistics/daily/:date', async (req, res) => {
    try {
        const stats = await getDailyStats(req.params.date);
        res.status(200).json({
            success: true,
            date: req.params.date,
            data: stats
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ========== PAYMENT ENDPOINTS ==========
// 20. Update payment status
app.put('/api/payments/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        if (!status) {
            return res.status(400).json({ success: false, error: 'Status is required' });
        }
        
        const changes = await updatePaymentStatus(req.params.id, status);
        if (changes === 0) {
            return res.status(404).json({ success: false, error: 'Payment not found' });
        }
        
        res.status(200).json({
            success: true,
            message: 'Payment status updated',
            paymentId: req.params.id,
            newStatus: status
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// ========== CUSTOMERS ENDPOINTS ==========
// 21. Get all customers
app.get('/api/customers', async (req, res) => {
    try {
        const customers = await getAllCustomers();
        res.status(200).json({
            success: true,
            data: customers,
            count: customers.length
        });
    } catch (error) {
        console.error('Error fetching customers:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// 22. Get customer by email
app.get('/api/customers/email/:email', async (req, res) => {
    try {
        const customer = await getCustomerByEmail(req.params.email);
        if (!customer) {
            return res.status(404).json({ success: false, error: 'Customer not found' });
        }
        res.status(200).json({ success: true, data: customer });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

// 23. Get all bookings
app.get('/api/all-bookings', async (req, res) => {
    try {
        const bookings = await getAllBookings();
        res.status(200).json({
            success: true,
            data: bookings,
            count: bookings.length
        });
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ success: false, error: error.message });
    }
});

// 13. Health check
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString(),
        database: 'museum.db',
        endpoints: {
            bookings: '/api/bookings, /api/bookings/:id, /api/bookings/email/:email',
            payments: '/api/payments, /api/payments/:id, /api/payments/:id/status',
            tickets: '/api/tickets, /api/tickets/:id',
            exhibitions: '/api/exhibitions',
            announcements: '/api/announcements',
            customers: '/api/customers, /api/customers/email/:email',
            statistics: '/api/statistics, /api/statistics/daily/:date',
            chatbot: '/api/chatbot'
        }
    });
});

// Start server
app.listen(PORT, () => {
    console.log('\n╔════════════════════════════════════════╗');
    console.log('║    🏛️  MUSEUM BOOKING SYSTEM STARTED  ║');
    console.log('╚════════════════════════════════════════╝\n');
    console.log(`✅ Server: http://localhost:${PORT}`);
    console.log(`📊 API: http://localhost:${PORT}/api`);
    console.log(`😊 Dashboard: http://localhost:${PORT}/customer-dashboard.html`);
    console.log(`👔 Manager: http://localhost:${PORT}/manager-dashboard.html`);
    console.log(`💬 Chatbot: Available in dashboards`);
    console.log(`💰 Real UPI: maharshipatel01102005@okaxis`);
    console.log(`💵 Exchange Rate: 1 USD = ₹83.50`);
    console.log(`📁 Database: museum.db`);
    console.log(`\n📚 API Documentation available at /api/health\n`);
});

module.exports = app;
