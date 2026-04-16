const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const dbPath = path.join(__dirname, 'museum.db');
const db = new sqlite3.Database(dbPath);

// Enable foreign keys
db.run('PRAGMA foreign_keys = ON');

console.log(`📊 Database: ${dbPath}`);

// ===== DATABASE INITIALIZATION =====

function initializeDatabase() {
    return new Promise((resolve, reject) => {
        db.serialize(() => {
            // 1. CUSTOMERS TABLE
            db.run(`
                CREATE TABLE IF NOT EXISTS customers (
                    id TEXT PRIMARY KEY,
                    firstName TEXT NOT NULL,
                    lastName TEXT NOT NULL,
                    email TEXT UNIQUE NOT NULL,
                    phoneNumber TEXT,
                    password TEXT,
                    role TEXT DEFAULT 'customer',
                    address TEXT,
                    city TEXT,
                    state TEXT,
                    zipCode TEXT,
                    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `, (err) => {
                if (err) console.error('Error creating customers table:', err);
                else console.log('✅ Customers table initialized');
            });

            // 2. TICKETS TABLE
            db.run(`
                CREATE TABLE IF NOT EXISTS tickets (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    type TEXT NOT NULL,
                    description TEXT,
                    priceUSD REAL NOT NULL,
                    priceINR REAL NOT NULL,
                    maxVisitors INTEGER,
                    currentVisitors INTEGER DEFAULT 0,
                    availableSlots INTEGER,
                    isActive BOOLEAN DEFAULT 1,
                    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `, (err) => {
                if (err) console.error('Error creating tickets table:', err);
                else console.log('✅ Tickets table initialized');
            });

            // 3. BOOKINGS TABLE
            db.run(`
                CREATE TABLE IF NOT EXISTS bookings (
                    id TEXT PRIMARY KEY,
                    customerId TEXT NOT NULL,
                    customerName TEXT NOT NULL,
                    customerEmail TEXT NOT NULL,
                    phoneNumber TEXT,
                    ticketId TEXT,
                    ticketName TEXT,
                    ticketType TEXT,
                    visitDate TEXT NOT NULL,
                    visitTime TEXT NOT NULL,
                    ticketCount INTEGER NOT NULL,
                    totalPriceUSD REAL,
                    totalPriceINR REAL,
                    status TEXT DEFAULT 'pending',
                    bookingReference TEXT,
                    specialRequirements TEXT,
                    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (customerId) REFERENCES customers(id),
                    FOREIGN KEY (ticketId) REFERENCES tickets(id)
                )
            `, (err) => {
                if (err) console.error('Error creating bookings table:', err);
                else console.log('✅ Bookings table initialized');
            });

            // 4. PAYMENTS TABLE
            db.run(`
                CREATE TABLE IF NOT EXISTS payments (
                    id TEXT PRIMARY KEY,
                    bookingId TEXT NOT NULL,
                    customerId TEXT NOT NULL,
                    paymentMethod TEXT NOT NULL,
                    amountUSD REAL NOT NULL,
                    amountINR REAL NOT NULL,
                    status TEXT DEFAULT 'pending',
                    transactionId TEXT,
                    upiId TEXT,
                    cardLastFour TEXT,
                    cardBrand TEXT,
                    referenceNumber TEXT,
                    failureReason TEXT,
                    paymentDate TEXT,
                    completedDate TEXT,
                    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (bookingId) REFERENCES bookings(id),
                    FOREIGN KEY (customerId) REFERENCES customers(id)
                )
            `, (err) => {
                if (err) console.error('Error creating payments table:', err);
                else console.log('✅ Payments table initialized');
            });

            // 5. EXHIBITIONS TABLE
            db.run(`
                CREATE TABLE IF NOT EXISTS exhibitions (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    description TEXT,
                    category TEXT,
                    startDate TEXT,
                    endDate TEXT,
                    location TEXT,
                    imageUrl TEXT,
                    isActive BOOLEAN DEFAULT 1,
                    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `, (err) => {
                if (err) console.error('Error creating exhibitions table:', err);
                else console.log('✅ Exhibitions table initialized');
            });

            // 6. ANNOUNCEMENTS TABLE
            db.run(`
                CREATE TABLE IF NOT EXISTS announcements (
                    id TEXT PRIMARY KEY,
                    title TEXT NOT NULL,
                    content TEXT,
                    type TEXT,
                    priority TEXT DEFAULT 'normal',
                    isActive BOOLEAN DEFAULT 1,
                    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `, (err) => {
                if (err) console.error('Error creating announcements table:', err);
                else console.log('✅ Announcements table initialized');
            });

            // 7. AUDIT LOG TABLE
            db.run(`
                CREATE TABLE IF NOT EXISTS audit_logs (
                    id TEXT PRIMARY KEY,
                    userId TEXT,
                    action TEXT NOT NULL,
                    entityType TEXT,
                    entityId TEXT,
                    details TEXT,
                    ipAddress TEXT,
                    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `, (err) => {
                if (err) console.error('Error creating audit_logs table:', err);
                else console.log('✅ Audit logs table initialized');
            });

            // 8. FEEDBACK TABLE
            db.run(`
                CREATE TABLE IF NOT EXISTS feedback (
                    id TEXT PRIMARY KEY,
                    customerId TEXT,
                    customerName TEXT,
                    customerEmail TEXT,
                    rating INTEGER,
                    comment TEXT,
                    category TEXT,
                    status TEXT DEFAULT 'new',
                    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (customerId) REFERENCES customers(id)
                )
            `, (err) => {
                if (err) console.error('Error creating feedback table:', err);
                else console.log('✅ Feedback table initialized');
            });

            // Create indexes for better performance
            db.run('CREATE INDEX IF NOT EXISTS idx_bookings_customer ON bookings(customerId)');
            db.run('CREATE INDEX IF NOT EXISTS idx_bookings_email ON bookings(customerEmail)');
            db.run('CREATE INDEX IF NOT EXISTS idx_bookings_date ON bookings(visitDate)');
            db.run('CREATE INDEX IF NOT EXISTS idx_payments_booking ON payments(bookingId)');
            db.run('CREATE INDEX IF NOT EXISTS idx_payments_customer ON payments(customerId)');
            
            console.log('✅ Database indexes created');
            resolve();
        });
    });
}

// ===== SEED DATA FUNCTION =====

async function seedInitialData() {
    try {
        // Check if data already exists
        const bookingCount = await new Promise((resolve, reject) => {
            db.get('SELECT COUNT(*) as count FROM bookings', (err, row) => {
                if (err) reject(err);
                else resolve(row?.count || 0);
            });
        });

        if (bookingCount > 0) {
            console.log('✅ Database already has data, skipping seed');
            return;
        }

        console.log('🌱 Seeding initial data...');

        // Seed Tickets
        const tickets = [
            {
                id: uuidv4(),
                name: 'Adult General Admission',
                type: 'adult',
                description: 'Full day access to all exhibitions',
                priceUSD: 20,
                priceINR: 1670,
                maxVisitors: 500,
                availableSlots: 500
            },
            {
                id: uuidv4(),
                name: 'Child Ticket',
                type: 'child',
                description: 'For children under 12 years old',
                priceUSD: 10,
                priceINR: 835,
                maxVisitors: 300,
                availableSlots: 300
            },
            {
                id: uuidv4(),
                name: 'Senior Ticket',
                type: 'senior',
                description: 'For visitors 65 years and above',
                priceUSD: 15,
                priceINR: 1252.50,
                maxVisitors: 200,
                availableSlots: 200
            },
            {
                id: uuidv4(),
                name: 'Family Package',
                type: 'family',
                description: 'Up to 2 adults and 3 children',
                priceUSD: 50,
                priceINR: 4175,
                maxVisitors: 100,
                availableSlots: 100
            },
            {
                id: uuidv4(),
                name: 'Group (10+ people)',
                type: 'group',
                description: 'Special group rates',
                priceUSD: 18,
                priceINR: 1503,
                maxVisitors: 50,
                availableSlots: 50
            }
        ];

        for (let ticket of tickets) {
            await insertTicket(ticket);
        }
        console.log(`✅ Seeded ${tickets.length} tickets`);

        // Seed Exhibitions
        const exhibitions = [
            {
                id: uuidv4(),
                name: 'Ancient Egypt Collection',
                description: 'Discover the wonders of Ancient Egypt with mummified remains and hieroglyphic artifacts',
                category: 'history',
                location: 'Wing A, Ground Floor',
                startDate: '2026-01-01',
                endDate: '2026-12-31'
            },
            {
                id: uuidv4(),
                name: 'Modern Art Gallery',
                description: 'Contemporary masterpieces from renowned international and local artists',
                category: 'art',
                location: 'Wing B, First Floor',
                startDate: '2026-01-15',
                endDate: '2026-06-30'
            },
            {
                id: uuidv4(),
                name: 'Interactive Technology Zone',
                description: 'Experience cutting-edge interactive exhibits combining art and technology',
                category: 'technology',
                location: 'Wing C, Second Floor',
                startDate: '2026-02-01',
                endDate: '2026-12-31'
            },
            {
                id: uuidv4(),
                name: 'Natural History Section',
                description: 'Explore fossils, minerals, and wildlife specimens from around the world',
                category: 'natural',
                location: 'Wing D, Ground Floor',
                startDate: '2026-01-01',
                endDate: '2026-12-31'
            },
            {
                id: uuidv4(),
                name: 'Cultural Heritage Wing',
                description: 'Journey through diverse cultures with traditional artifacts and art',
                category: 'culture',
                location: 'Wing E, First Floor',
                startDate: '2026-03-01',
                endDate: '2026-12-31'
            }
        ];

        for (let exhibition of exhibitions) {
            await insertExhibition(exhibition);
        }
        console.log(`✅ Seeded ${exhibitions.length} exhibitions`);

        // Seed Sample Customers
        const customers = [
            {
                id: uuidv4(),
                firstName: 'Rajesh',
                lastName: 'Kumar',
                email: 'rajesh.kumar@email.com',
                phoneNumber: '+91-9876543210',
                password: 'password123',
                role: 'customer',
                city: 'Mumbai'
            },
            {
                id: uuidv4(),
                firstName: 'Priya',
                lastName: 'Singh',
                email: 'priya.singh@email.com',
                phoneNumber: '+91-9876543211',
                password: 'password123',
                role: 'customer',
                city: 'Delhi'
            },
            {
                id: uuidv4(),
                firstName: 'Amit',
                lastName: 'Patel',
                email: 'amit.patel@email.com',
                phoneNumber: '+91-9876543212',
                password: 'password123',
                role: 'customer',
                city: 'Bangalore'
            },
            {
                id: uuidv4(),
                firstName: 'Neha',
                lastName: 'Sharma',
                email: 'neha.sharma@email.com',
                phoneNumber: '+91-9876543213',
                password: 'password123',
                role: 'customer',
                city: 'Pune'
            },
            {
                id: uuidv4(),
                firstName: 'Manager',
                lastName: 'Admin',
                email: 'manager@museum.com',
                phoneNumber: '+91-9000000000',
                password: 'manager123',
                role: 'manager'
            }
        ];

        const customerIds = {};
        for (let customer of customers) {
            await insertCustomer(customer);
            customerIds[customer.email] = customer.id;
        }
        console.log(`✅ Seeded ${customers.length} customers`);

        // Seed Sample Bookings
        const ticketIds = tickets.map(t => t.id);
        const bookings = [
            {
                id: uuidv4(),
                customerId: customerIds['rajesh.kumar@email.com'],
                customerName: 'Rajesh Kumar',
                customerEmail: 'rajesh.kumar@email.com',
                phoneNumber: '+91-9876543210',
                ticketId: ticketIds[0],
                ticketName: 'Adult General Admission',
                ticketType: 'adult',
                visitDate: '2026-04-20',
                visitTime: '10:00 AM',
                ticketCount: 2,
                totalPriceUSD: 40,
                totalPriceINR: 3340,
                status: 'confirmed',
                bookingReference: 'BK0001'
            },
            {
                id: uuidv4(),
                customerId: customerIds['priya.singh@email.com'],
                customerName: 'Priya Singh',
                customerEmail: 'priya.singh@email.com',
                phoneNumber: '+91-9876543211',
                ticketId: ticketIds[3],
                ticketName: 'Family Package',
                ticketType: 'family',
                visitDate: '2026-04-22',
                visitTime: '2:00 PM',
                ticketCount: 1,
                totalPriceUSD: 50,
                totalPriceINR: 4175,
                status: 'confirmed',
                bookingReference: 'BK0002'
            },
            {
                id: uuidv4(),
                customerId: customerIds['amit.patel@email.com'],
                customerName: 'Amit Patel',
                customerEmail: 'amit.patel@email.com',
                phoneNumber: '+91-9876543212',
                ticketId: ticketIds[0],
                ticketName: 'Adult General Admission',
                ticketType: 'adult',
                visitDate: '2026-04-25',
                visitTime: '11:00 AM',
                ticketCount: 1,
                totalPriceUSD: 20,
                totalPriceINR: 1670,
                status: 'pending',
                bookingReference: 'BK0003'
            },
            {
                id: uuidv4(),
                customerId: customerIds['neha.sharma@email.com'],
                customerName: 'Neha Sharma',
                customerEmail: 'neha.sharma@email.com',
                phoneNumber: '+91-9876543213',
                ticketId: ticketIds[1],
                ticketName: 'Child Ticket',
                ticketType: 'child',
                visitDate: '2026-04-26',
                visitTime: '3:00 PM',
                ticketCount: 3,
                totalPriceUSD: 30,
                totalPriceINR: 2505,
                status: 'confirmed',
                bookingReference: 'BK0004'
            }
        ];

        const bookingIds = [];
        for (let booking of bookings) {
            await insertBooking(booking);
            bookingIds.push(booking.id);
        }
        console.log(`✅ Seeded ${bookings.length} bookings`);

        // Seed Sample Payments
        const payments = [
            {
                id: uuidv4(),
                bookingId: bookingIds[0],
                customerId: customerIds['rajesh.kumar@email.com'],
                paymentMethod: 'upi',
                amountUSD: 40,
                amountINR: 3340,
                status: 'completed',
                upiId: 'maharshipatel01102005@okaxis',
                transactionId: 'TXN20260416001',
                referenceNumber: 'REF0001',
                paymentDate: '2026-04-16T10:30:00Z',
                completedDate: '2026-04-16T10:35:00Z'
            },
            {
                id: uuidv4(),
                bookingId: bookingIds[1],
                customerId: customerIds['priya.singh@email.com'],
                paymentMethod: 'card',
                amountUSD: 50,
                amountINR: 4175,
                status: 'completed',
                cardLastFour: '4242',
                cardBrand: 'Visa',
                transactionId: 'TXN20260416002',
                referenceNumber: 'REF0002',
                paymentDate: '2026-04-16T11:00:00Z',
                completedDate: '2026-04-16T11:05:00Z'
            },
            {
                id: uuidv4(),
                bookingId: bookingIds[2],
                customerId: customerIds['amit.patel@email.com'],
                paymentMethod: 'upi',
                amountUSD: 20,
                amountINR: 1670,
                status: 'pending',
                upiId: 'amit.patel@upi',
                transactionId: 'TXN20260416003',
                referenceNumber: 'REF0003',
                paymentDate: '2026-04-16T12:00:00Z'
            },
            {
                id: uuidv4(),
                bookingId: bookingIds[3],
                customerId: customerIds['neha.sharma@email.com'],
                paymentMethod: 'cash',
                amountUSD: 30,
                amountINR: 2505,
                status: 'completed',
                transactionId: 'TXN20260416004',
                referenceNumber: 'REF0004',
                paymentDate: '2026-04-16T15:00:00Z',
                completedDate: '2026-04-16T15:05:00Z'
            }
        ];

        for (let payment of payments) {
            await insertPayment(payment);
        }
        console.log(`✅ Seeded ${payments.length} payments`);

        // Seed Announcements
        const announcements = [
            {
                id: uuidv4(),
                title: 'Museum Closed for Maintenance',
                content: 'The museum will be closed on May 1st for annual maintenance.',
                type: 'info',
                priority: 'high',
                isActive: true
            },
            {
                id: uuidv4(),
                title: 'New Exhibition Launching',
                content: 'A stunning new exhibition featuring modern art will open on June 1st.',
                type: 'announcement',
                priority: 'normal',
                isActive: true
            },
            {
                id: uuidv4(),
                title: 'Special Group Discounts',
                content: 'Groups of 10 or more now get 20% discount on all tickets.',
                type: 'promotion',
                priority: 'normal',
                isActive: true
            }
        ];

        for (let announcement of announcements) {
            await insertAnnouncement(announcement);
        }
        console.log(`✅ Seeded ${announcements.length} announcements`);

        console.log('🌱 Data seeding completed successfully!\n');
    } catch (error) {
        console.error('Error seeding data:', error);
    }
}

// ===== CUSTOMER FUNCTIONS =====

function insertCustomer(customer) {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT OR IGNORE INTO customers 
            (id, firstName, lastName, email, phoneNumber, password, role, address, city, state, zipCode)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        db.run(query, [
            customer.id,
            customer.firstName,
            customer.lastName,
            customer.email,
            customer.phoneNumber || '',
            customer.password || '',
            customer.role || 'customer',
            customer.address || '',
            customer.city || '',
            customer.state || '',
            customer.zipCode || ''
        ], function(err) {
            if (err) reject(err);
            else resolve({ id: customer.id });
        });
    });
}

function getCustomerByEmail(email) {
    return new Promise((resolve, reject) => {
        db.get('SELECT * FROM customers WHERE email = ?', [email], (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

function getAllCustomers() {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM customers WHERE role = "customer" ORDER BY createdAt DESC', (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

// ===== TICKET FUNCTIONS =====

function insertTicket(ticket) {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT OR IGNORE INTO tickets 
            (id, name, type, description, priceUSD, priceINR, maxVisitors, availableSlots, isActive)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        db.run(query, [
            ticket.id,
            ticket.name,
            ticket.type,
            ticket.description || '',
            ticket.priceUSD,
            ticket.priceINR,
            ticket.maxVisitors || 0,
            ticket.availableSlots || 0,
            ticket.isActive !== false ? 1 : 0
        ], function(err) {
            if (err) reject(err);
            else resolve({ id: ticket.id });
        });
    });
}

function getAllTickets() {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM tickets WHERE isActive = 1 ORDER BY name', (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

function getTicketById(ticketId) {
    return new Promise((resolve, reject) => {
        db.get('SELECT * FROM tickets WHERE id = ?', [ticketId], (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

// ===== BOOKING FUNCTIONS =====

function insertBooking(booking) {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT OR IGNORE INTO bookings 
            (id, customerId, customerName, customerEmail, phoneNumber, ticketId, ticketName, ticketType, 
             visitDate, visitTime, ticketCount, totalPriceUSD, totalPriceINR, status, bookingReference, specialRequirements)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        db.run(query, [
            booking.id,
            booking.customerId,
            booking.customerName,
            booking.customerEmail,
            booking.phoneNumber || '',
            booking.ticketId || null,
            booking.ticketName,
            booking.ticketType,
            booking.visitDate,
            booking.visitTime,
            booking.ticketCount,
            booking.totalPriceUSD || 0,
            booking.totalPriceINR || 0,
            booking.status || 'pending',
            booking.bookingReference || '',
            booking.specialRequirements || ''
        ], function(err) {
            if (err) reject(err);
            else resolve({ id: booking.id });
        });
    });
}

function getAllBookings() {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT b.*, p.paymentMethod, p.status as paymentStatus, p.amountINR as paidAmount
            FROM bookings b
            LEFT JOIN payments p ON b.id = p.bookingId
            ORDER BY b.createdAt DESC
        `;
        db.all(query, (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

function getBookingById(bookingId) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT b.*, p.* as payment
            FROM bookings b
            LEFT JOIN payments p ON b.id = p.bookingId
            WHERE b.id = ?
        `;
        db.get(query, [bookingId], (err, row) => {
            if (err) reject(err);
            else resolve(row);
        });
    });
}

function getBookingsByEmail(email) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT b.*, p.paymentMethod, p.status as paymentStatus, p.amountINR as paidAmount
            FROM bookings b
            LEFT JOIN payments p ON b.id = p.bookingId
            WHERE b.customerEmail = ?
            ORDER BY b.createdAt DESC
        `;
        db.all(query, [email], (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

function updateBookingStatus(bookingId, status) {
    return new Promise((resolve, reject) => {
        const query = 'UPDATE bookings SET status = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?';
        db.run(query, [status, bookingId], function(err) {
            if (err) reject(err);
            else resolve(this.changes);
        });
    });
}

function deleteBooking(bookingId) {
    return new Promise((resolve, reject) => {
        const deletePaymentsQuery = 'DELETE FROM payments WHERE bookingId = ?';
        db.run(deletePaymentsQuery, [bookingId], function(err) {
            if (err) {
                reject(err);
                return;
            }
            const deleteBookingQuery = 'DELETE FROM bookings WHERE id = ?';
            db.run(deleteBookingQuery, [bookingId], function(err) {
                if (err) reject(err);
                else resolve(this.changes);
            });
        });
    });
}

// ===== PAYMENT FUNCTIONS =====

function insertPayment(payment) {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT OR IGNORE INTO payments 
            (id, bookingId, customerId, paymentMethod, amountUSD, amountINR, status, 
             transactionId, upiId, cardLastFour, cardBrand, referenceNumber, paymentDate, completedDate)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        db.run(query, [
            payment.id,
            payment.bookingId,
            payment.customerId,
            payment.paymentMethod,
            payment.amountUSD || 0,
            payment.amountINR || 0,
            payment.status || 'pending',
            payment.transactionId || '',
            payment.upiId || '',
            payment.cardLastFour || '',
            payment.cardBrand || '',
            payment.referenceNumber || '',
            payment.paymentDate || new Date().toISOString(),
            payment.completedDate || null
        ], function(err) {
            if (err) reject(err);
            else resolve({ id: payment.id });
        });
    });
}

function getAllPayments() {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT p.*, b.customerName, b.customerEmail, b.ticketName, b.visitDate
            FROM payments p
            LEFT JOIN bookings b ON p.bookingId = b.id
            ORDER BY p.createdAt DESC
        `;
        db.all(query, (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

function getPaymentsByBooking(bookingId) {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM payments WHERE bookingId = ? ORDER BY createdAt DESC', [bookingId], (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

function updatePaymentStatus(paymentId, status) {
    return new Promise((resolve, reject) => {
        const query = 'UPDATE payments SET status = ?, completedDate = CURRENT_TIMESTAMP, updatedAt = CURRENT_TIMESTAMP WHERE id = ?';
        db.run(query, [status, paymentId], function(err) {
            if (err) reject(err);
            else resolve(this.changes);
        });
    });
}

// ===== EXHIBITION FUNCTIONS =====

function insertExhibition(exhibition) {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT OR IGNORE INTO exhibitions 
            (id, name, description, category, startDate, endDate, location, imageUrl, isActive)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        db.run(query, [
            exhibition.id,
            exhibition.name,
            exhibition.description || '',
            exhibition.category || '',
            exhibition.startDate || '',
            exhibition.endDate || '',
            exhibition.location || '',
            exhibition.imageUrl || '',
            exhibition.isActive !== false ? 1 : 0
        ], function(err) {
            if (err) reject(err);
            else resolve({ id: exhibition.id });
        });
    });
}

function getAllExhibitions() {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM exhibitions WHERE isActive = 1 ORDER BY startDate DESC', (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

// ===== ANNOUNCEMENT FUNCTIONS =====

function insertAnnouncement(announcement) {
    return new Promise((resolve, reject) => {
        const query = `
            INSERT INTO announcements 
            (id, title, content, type, priority, isActive)
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        db.run(query, [
            announcement.id,
            announcement.title,
            announcement.content || '',
            announcement.type || 'info',
            announcement.priority || 'normal',
            announcement.isActive !== false ? 1 : 0
        ], function(err) {
            if (err) reject(err);
            else resolve({ id: announcement.id });
        });
    });
}

function getAllAnnouncements() {
    return new Promise((resolve, reject) => {
        db.all('SELECT * FROM announcements WHERE isActive = 1 ORDER BY createdAt DESC', (err, rows) => {
            if (err) reject(err);
            else resolve(rows || []);
        });
    });
}

// ===== STATISTICS FUNCTIONS =====

function getBookingStats() {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                COUNT(*) as totalBookings,
                SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) as confirmedBookings,
                SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pendingBookings,
                SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelledBookings,
                SUM(totalPriceINR) as totalRevenue,
                SUM(ticketCount) as totalTicketsSold
            FROM bookings
        `;
        db.get(query, (err, row) => {
            if (err) reject(err);
            else resolve(row || {});
        });
    });
}

function getPaymentStats() {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                COUNT(*) as totalPayments,
                SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completedPayments,
                SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pendingPayments,
                SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) as failedPayments,
                SUM(CASE WHEN status = 'completed' THEN amountINR ELSE 0 END) as totalRevenueINR,
                SUM(CASE WHEN status = 'completed' THEN amountUSD ELSE 0 END) as totalRevenueUSD
            FROM payments
        `;
        db.get(query, (err, row) => {
            if (err) reject(err);
            else resolve(row || {});
        });
    });
}

function getDailyStats(date) {
    return new Promise((resolve, reject) => {
        const query = `
            SELECT 
                COUNT(*) as bookingsCount,
                SUM(ticketCount) as ticketsSold,
                SUM(totalPriceINR) as revenueINR
            FROM bookings
            WHERE DATE(visitDate) = ?
        `;
        db.get(query, [date], (err, row) => {
            if (err) reject(err);
            else resolve(row || {});
        });
    });
}

module.exports = {
    db,
    initializeDatabase,
    seedInitialData,
    // Customer functions
    insertCustomer,
    getCustomerByEmail,
    getAllCustomers,
    // Ticket functions
    insertTicket,
    getAllTickets,
    getTicketById,
    // Booking functions
    insertBooking,
    getAllBookings,
    getBookingById,
    getBookingsByEmail,
    updateBookingStatus,
    deleteBooking,
    // Payment functions
    insertPayment,
    getAllPayments,
    getPaymentsByBooking,
    updatePaymentStatus,
    // Exhibition functions
    insertExhibition,
    getAllExhibitions,
    // Announcement functions
    insertAnnouncement,
    getAllAnnouncements,
    // Statistics
    getBookingStats,
    getPaymentStats,
    getDailyStats
};
