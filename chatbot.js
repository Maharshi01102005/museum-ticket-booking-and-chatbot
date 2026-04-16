// Advanced Chatbot Knowledge Base
const knowledgeBase = {
    museum: {
        name: "Museum",
        hours: "9:00 AM - 6:00 PM (Tuesday to Sunday)",
        closed: "Monday",
        address: "123 Museum Street, City Center",
        phone: "+91-XXXXX-XXXXX",
        email: "info@museum.com",
        about: "A world-class museum featuring ancient artifacts spanning 5000 years of history, modern art, and interactive exhibitions exploring civilization, culture, and human heritage.",
        established: "1985",
        totalExhibitions: 5,
        artifacts: "Over 50,000+ artifacts and collections",
        visitorsPerYear: "500,000+",
        guidedTours: {
            basic: { duration: "1.5 hours", cost: "Free with ticket", focus: "Highlights" },
            premium: { duration: "3 hours", cost: "₹500 extra ($6)", focus: "In-depth with historian" },
            specialized: { duration: "2 hours", cost: "₹300 extra ($3.50)", focus: "Single exhibition deep dive" }
        },
        historicalPeriodsCovered: [
            "Ancient Egypt (3000 BC - 30 BC)",
            "Medieval Times (500 AD - 1500 AD)",
            "Renaissance & Modern Era (1500 AD - Present)",
            "Contemporary Art (20th Century - Present)",
            "Cultural Traditions (Various Civilizations)"
        ]
    },
    tickets: {
        adult: {
            name: "Adult General Admission",
            price: 20,
            priceINR: 1670,
            description: "Full day access to all 5 exhibitions",
            age: "13 years and above",
            validity: "Valid for 1 day",
            includes: ["All exhibitions", "WiFi access", "Restroom facilities"]
        },
        child: {
            name: "Child Ticket",
            price: 10,
            priceINR: 835,
            description: "For children aged 3-12",
            age: "3-12 years",
            validity: "Valid for 1 day",
            includes: ["All exhibitions", "Activity booklet", "Child-friendly guide"]
        },
        senior: {
            name: "Senior Ticket",
            price: 15,
            priceINR: 1252.50,
            description: "For visitors 65 years and above with special benefits",
            age: "65+ years",
            validity: "Valid for 1 day",
            includes: ["All exhibitions", "Wheelchair access", "Priority seating", "Free bench breaks"]
        },
        family: {
            name: "Family Package",
            price: 50,
            priceINR: 4175,
            description: "Perfect for families - 2 adults + 3 children",
            composition: "2 adults + 3 children",
            includes: ["All exhibitions", "Group discount (15%)", "Free guided tour", "Free parking (3 hours)", "Refreshment vouchers"],
            savings: "Save ₹665 compared to individual tickets"
        },
        multiDay: {
            name: "3-Day Pass",
            price: 45,
            priceINR: 3750,
            description: "Visit multiple times within 15 days",
            validity: "Valid for any 3 days within 15 days",
            includes: ["All exhibitions", "Free guide on each visit", "10% gift shop discount", "Parking for 5 hours/day"]
        },
        group: {
            name: "Group Package (10+)",
            price: 18,
            priceINR: 1503,
            description: "For groups of 10 or more people",
            groupSize: "10+ persons",
            discount: "20% discount per person",
            includes: ["All exhibitions", "Dedicated group guide", "Free parking", "Group photo in museum", "Café discount"]
        }
    },
    paymentMethods: [
        "UPI (Google Pay, PhonePe, Paytm) - Instant",
        "Credit Card (Visa, Mastercard, RuPay)",
        "Debit Card",
        "Cash at counter",
        "Net Banking (All major Indian banks)"
    ],
    facilities: [
        "Free Parking (3-5 hours)",
        "Audio Guides Available (₹200 rental)",
        "Wheelchair Accessible (Full access)",
        "Cafeteria & Restaurant",
        "Gift Shop & Bookstore",
        "Restrooms (Every floor)",
        "First Aid & Medical",
        "WiFi Available (Free)",
        "Photography Zones",
        "Rest Areas with AC",
        "Kids Play Area",
        "Lockers for Bags"
    ],
    exhibitions: {
        "Ancient Egypt Collection": {
            duration: "1.5-2 hours",
            floor: "Ground Floor",
            highlights: ["Mummy artifacts", "Hieroglyphic inscriptions", "Pharaoh treasures", "Canopic jars"],
            historicalPeriod: "3000 BC - 30 BC",
            artifacts: "500+ pieces",
            specialFeature: "Interactive mummy wrapping exhibit"
        },
        "Modern Art Gallery": {
            duration: "1-1.5 hours",
            floor: "First Floor",
            highlights: ["Contemporary paintings", "Modern sculptures", "Digital art installations", "Photography collections"],
            historicalPeriod: "20th Century - Present",
            artifacts: "300+ artworks",
            specialFeature: "Monthly rotating exhibitions"
        },
        "Interactive Technology Zone": {
            duration: "1-2 hours",
            floor: "Second Floor",
            highlights: ["Virtual reality history tours", "3D ancient city reconstructions", "Interactive timelines", "Digital archaeology"],
            historicalPeriod: "Educational & Interactive",
            artifacts: "40+ interactive stations",
            specialFeature: "Hands-on learning for all ages"
        },
        "Natural History Section": {
            duration: "1.5-2 hours",
            floor: "Second Floor",
            highlights: ["Dinosaur fossils", "Geological specimens", "Evolution timeline", "Animal skeletons"],
            historicalPeriod: "Prehistoric - Modern",
            artifacts: "800+ specimens",
            specialFeature: "Life-sized dinosaur replicas"
        },
        "Cultural Heritage Wing": {
            duration: "1.5-2 hours",
            floor: "Third Floor",
            highlights: ["Traditional costumes", "Religious artifacts", "Festival items", "Craft demonstrations"],
            historicalPeriod: "Various Cultures",
            artifacts: "600+ cultural items",
            specialFeature: "Weekend cultural performances"
        }
    },
    budgetPlanning: {
        soloVisitor: {
            type: "Single person, all exhibitions",
            adult: 1670,
            guide: "Free",
            total: 1670,
            description: "Adult admission covers all 5 exhibitions"
        },
        couple: {
            type: "2 adults, all exhibitions",
            cost: "2 × ₹1,670 = ₹3,340",
            description: "OR: Family package ₹4,175 (5% extra but includes guide + parking)"
        },
        family4: {
            type: "2 adults + 2 children",
            breakdown: "₹1,670×2 + ₹835×2 = ₹4,840",
            withFamily: "Family Package = ₹4,175 (Save ₹665 = 14%)",
            recommended: "Family Package for best value"
        },
        fullExperience: {
            type: "Solo visitor with premium guide",
            breakdown: "Admission: ₹1,670 + Premium Guide: ₹500 + Café: ₹500 = ₹2,670",
            duration: "Full day (7-8 hours)",
            includes: "Complete historical knowledge"
        },
        groupOf10: {
            type: "Group of 10+ people",
            perPerson: "₹1,503 (20% discount)",
            totalCost: "₹15,030",
            savings: "Save ₹20% per person",
            includes: "Dedicated guide + parking + café discount"
        }
    },
    historicalInfo: {
        "Ancient Egypt": {
            period: "3000 BC - 30 BC",
            highlights: "Pharaonic civilization, pyramids, mummies, hieroglyphic writing",
            artifacts: "Canopic jars, scarabs, jewelry, papyrus scrolls",
            facts: "Egyptian civilization lasted 3000 years - one of the longest in history!"
        },
        "Medieval Times": {
            period: "500 AD - 1500 AD",
            highlights: "Medieval kingdoms, religious architecture, weapons, manuscripts",
            artifacts: "Swords, shields, crowns, religious manuscripts, manuscripts",
            facts: "Bridge between ancient and modern civilizations"
        },
        "Renaissance": {
            period: "1500 AD - 1700 AD",
            highlights: "Artistic revolution, scientific discoveries, cultural rebirth",
            artifacts: "Renaissance paintings, sculptures, scientific instruments",
            facts: "Period of human enlightenment and cultural flowering"
        },
        "Modern Era": {
            period: "1700 AD - 1900 AD",
            highlights: "Industrial revolution, modern art movements, technological advances",
            artifacts: "Early machines, modern art, photography, early vehicles",
            facts: "Foundation for today's world"
        },
        "Contemporary": {
            period: "1900 AD - Present",
            highlights: "Digital art, modern culture, contemporary movements",
            artifacts: "Modern paintings, sculptures, digital installations",
            facts: "Art reflecting current society and digital age"
        }
    },
    visitPlans: {
        quick: {
            name: "Quick Visit (2 hours)",
            exhibitions: ["Ancient Egypt", "Modern Art Gallery"],
            cost: 1670,
            guides: "Self-guided or free museum map",
            bestFor: "Busy professionals, students"
        },
        standard: {
            name: "Standard Visit (4 hours)",
            exhibitions: ["Ancient Egypt", "Modern Art", "Interactive Technology"],
            cost: 1670,
            guides: "Audio guide recommended (₹200 extra)",
            bestFor: "Casual visitors, families with older kids"
        },
        comprehensive: {
            name: "Complete Visit (6-8 hours)",
            exhibitions: ["All 5 exhibitions"],
            cost: 1670,
            guides: "Premium guide recommended (₹500 extra)",
            bestFor: "History enthusiasts, researchers, full-day explorers"
        },
        educational: {
            name: "Educational Tour (5 hours)",
            exhibitions: ["All exhibitions", "Specialized historian guide"],
            cost: "1670 + 500 (guide)",
            guides: "Expert historian leading the tour",
            bestFor: "Students, academics, culture enthusiasts"
        }
    }
};

// Advanced Chatbot Response Generator
function generateChatbotResponse(userMessage, userBookings, allBookings, stats) {
    const message = userMessage.toLowerCase().trim();
    let response = "";

    // Greeting responses
    if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
        response = `👋 Hello! Welcome to Our Advanced Museum Assistant!\n\n🏛️ I can help you with:\n🎫 Ticket pricing & booking\n💳 Payment information\n📅 Museum hours & location\n💰 Budget planning for visits\n🎓 Historical information (5000 years!)\n🗺️ Exhibition details & tour plans\n🕐 Visit duration planning\n👥 Group bookings & discounts\n📊 Your bookings & statistics\n\nWhat would you like to know?`;
    }

    // Budget planning questions
    else if (message.includes("budget") || (message.includes("spend") && message.includes("museum")) || message.includes("cost of visit") || message.includes("how much i need")) {
        if (message.includes("history") || message.includes("all exhibition")) {
            response = `💰 **COST TO EXPLORE ENTIRE MUSEUM HISTORY & ALL EXHIBITIONS:**\n\n📌 **Budget Breakdown:**\n\n1️⃣ **Admission Only:**\n   • Adult: ₹1,670 ($20)\n   • Gives you: Full day access to all 5 exhibitions\n\n2️⃣ **WITH Premium Guide (RECOMMENDED):**\n   • Admission: ₹1,670\n   • Guide: ₹500 (3-hour comprehensive historical tour)\n   • **Total: ₹2,170 ($26)**\n   • **Benefits:** Learn 5000 years of history with expert!\n\n3️⃣ **COMPLETE EXPERIENCE DAY:**\n   • Admission: ₹1,670\n   • Premium Guide: ₹500\n   • Café (lunch & snacks): ₹500-800\n   • **Total: ₹2,670-2,970 ($32-36)**\n   • **Duration:** 7-8 hours full immersion\n\n4️⃣ **WHAT YOU'LL EXPLORE:**\n   ✅ Ancient Egypt (3000 BC) - 1.5-2 hrs\n   ✅ Medieval Times - 1-1.5 hrs\n   ✅ Renaissance & Modern - 1.5 hrs\n   ✅ Contemporary Art - 1 hr\n   ✅ Cultural Heritage - 1.5 hrs\n   ✅ Natural History - 1.5-2 hrs\n\n**Recommendation:** Book Premium Guide (₹500) for complete historical understanding!\n\nReady to book? Say "Book adult ticket"`;
        } else if (message.includes("family")) {
            response = `💰 **FAMILY BUDGET PLANNING:**\n\n👨‍👩‍👧 **For 2 Adults + 2 Children:**\n\n**Option 1 - Individual Tickets:**\n• 2 × Adult (₹1,670) = ₹3,340\n• 2 × Child (₹835) = ₹1,670\n• Total: ₹5,010\n\n**Option 2 - FAMILY PACKAGE (SAVE 14%):**\n• Family Package: ₹4,175\n• **Savings: ₹835 (14% discount!)**\n• Includes: Free guide, free parking, all exhibitions\n\n**Option 3 - PREMIUM FAMILY EXPERIENCE:**\n• Family Package: ₹4,175\n• Premium Guide: ₹500\n• Café (2 meals): ₹800\n• **Total: ₹5,475**\n• **Duration:** Full day (6-8 hours)\n\n**Family Perks:**\n✓ Kids play area\n✓ Activity booklets for children\n✓ Easy wheelchair access\n✓ Multiple rest areas\n\n**Best Value:** Family Package at ₹4,175!\n\nWant to book? Say "Book family package"`;
        } else if (message.includes("group")) {
            response = `💰 **GROUP BUDGET PLANNING (10+ People):**\n\n👥 **For Group of 10+:**\n\n📊 **Cost Breakdown:**\n• Per person: ₹1,503 (20% discount from ₹1,670)\n• Group of 10: ₹15,030 total\n• **vs. regular (10×₹1,670) = ₹16,700**\n• **GROUP SAVINGS: ₹1,670 (10%)**\n\n**What's Included:**\n✓ All 5 exhibitions\n✓ Dedicated group guide\n✓ Free parking (5 hours)\n✓ Café 15% discount\n✓ Group photo in museum\n✓ Priority entry\n✓ Rest areas reserved for group\n\n**Enhanced Experience (+ ₹500):**\n• Specialist historian guide\n• In-depth historical tour\n• Q&A session\n• Certificate of participation\n\n**For 10 people with guide:**\n• ₹15,030 + (₹500 × guide share)\n• **Total: ₹15,530** = **₹1,553 per person**\n\n**Perfect for:**\n• School groups\n• Corporate events\n• Family reunions\n• Educational trips\n\nReady to book group? Say "Group booking for [number] people"`;
        } else {
            response = `💰 **MUSEUM VISIT BUDGET OPTIONS:**\n\n🎫 **SOLO VISITOR:**\n• Basic: ₹1,670 (admission only)\n• With Guide: ₹2,170 (+ ₹500 premium guide)\n• Full Day: ₹2,670 (+ café meals)\n\n👨‍👩‍👧 **FAMILY (2+2):**\n• Best Option: Family Package ₹4,175 (save ₹835)\n• With Guide: ₹4,675\n\n👥 **GROUPS (10+):**\n• Per person: ₹1,503 (20% discount)\n• Group of 10: ₹15,030\n\n🎓 **EDUCATIONAL TOUR:**\n• Admission: ₹1,670\n• Specialist Guide: ₹500-800\n• Total: ₹2,170-2,470\n\nWhat's your visitor type? I can give detailed budget!`;
        }
    }

    // Historical information
    else if (message.includes("history") && !message.includes("history of museum")) {
        response = `🏛️ **EXPLORE 5000 YEARS OF HISTORY:**\n\n**Ancient Egypt (3000 BC - 30 BC)**\n⏰ Duration: 1.5-2 hours\n✨ Highlights: Mummies, Pharaoh treasures, Hieroglyphics\n📚 Learn: One of world's longest civilizations (3000 years!)\n🎯 Artifacts: 500+ pieces including canopic jars, scarabs, papyrus\n\n**Medieval Times (500 AD - 1500 AD)**\n⏰ Duration: 1.5 hours\n✨ Highlights: Medieval weapons, crowns, religious manuscripts\n📚 Learn: Bridge between ancient and modern world\n🎯 Artifacts: Swords, shields, medieval armor\n\n**Renaissance (1500 AD - 1700 AD)**\n⏰ Duration: 1 hour\n✨ Highlights: Renaissance art, scientific instruments\n📚 Learn: Human enlightenment and cultural rebirth\n🎯 Artifacts: Paintings, sculptures, early scientific tools\n\n**Modern Era (1700 AD - 1900 AD)**\n⏰ Duration: 1.5 hours\n✨ Highlights: Industrial revolution artifacts, modern art\n📚 Learn: Foundation of today's world\n🎯 Artifacts: Early machines, modern vehicles, photography\n\n**Contemporary (1900 AD - Present)**\n⏰ Duration: 1-1.5 hours\n✨ Highlights: Modern art, digital installations\n📚 Learn: Contemporary culture and artistic movements\n🎯 Artifacts: Modern paintings, sculptures, digital art\n\n🎤 **Total Time to Cover All:** 6-8 hours with guide\n💰 **Cost:** ₹1,670 admission + ₹500 guide = ₹2,170\n\nWhich period interests you most?`;
    }

    // Visit planning
    else if (message.includes("visit plan") || message.includes("how long") || message.includes("hours needed") || message.includes("duration")) {
        response = `⏰ **VISIT DURATION & PLANS:**\n\n🚀 **Quick Visit (2 hours)**\n   • Ancient Egypt + Modern Art\n   • Best for: Busy professionals\n   • Cost: ₹1,670\n\n⭐ **Standard Visit (4 hours)**\n   • 3 exhibitions (skip 2)\n   • Best for: Casual visitors\n   • Cost: ₹1,670 + ₹200 audio guide\n\n🏆 **Complete Visit (6-8 hours - RECOMMENDED)**\n   • ALL 5 exhibitions\n   • Best for: History enthusiasts\n   • Cost: ₹1,670 + ₹500 guide = ₹2,170\n   • Includes: Expert guidance, lunch break\n\n🎓 **Educational Tour (5 hours)**\n   • All exhibitions + specialist guide\n   • Best for: Students, researchers\n   • Cost: ₹1,670 + ₹800 specialist = ₹2,470\n   • Includes: Deep historical knowledge\n\n📊 **Exhibition Times:**\n   • Ancient Egypt: 1.5-2 hours (500+ artifacts)\n   • Modern Art: 1-1.5 hours (300+ artworks)\n   • Interactive Tech: 1-2 hours (40+ stations)\n   • Natural History: 1.5-2 hours (800+ specimens)\n   • Cultural Heritage: 1.5-2 hours (600+ items)\n\nWhich plan suits you best?`;
    }

    // Exhibition details
    else if (message.includes("exhibition") || message.includes("what can i see")) {
        if (message.includes("egypt")) {
            response = `🇪🇬 **ANCIENT EGYPT COLLECTION**\n\n📍 **Floor:** Ground Floor\n⏰ **Duration:** 1.5-2 hours\n🎯 **Artifacts:** 500+ pieces\n\n✨ **What You'll See:**\n• Mummy displays with real coffins\n• Pharaoh treasures & jewelry\n• Hieroglyphic inscriptions (decoded!)\n• Canopic jars (organ preservation)\n• Scarabs & amulets\n• Papyrus scrolls with writings\n• Real gold masks\n\n🎓 **Learn:**\n• How mummies were made (step-by-step)\n• Daily life in ancient Egypt\n• Religious beliefs & afterlife\n• Hieroglyphic writing system\n• Pharaonic dynasty history (3000BC-30BC)\n\n📸 **Special Feature:** Interactive mummy wrapping exhibit!\n\n💡 **Best Time:** 1.5-2 hours commitment\n\nWant to learn about other exhibitions?`;
        } else if (message.includes("art")) {
            response = `🎨 **MODERN ART GALLERY**\n\n📍 **Floor:** First Floor  \n⏰ **Duration:** 1-1.5 hours\n🎯 **Artworks:** 300+ pieces\n\n✨ **What You'll See:**\n• Contemporary paintings (20th-21st century)\n• Modern sculptures & installations\n• Photography collections\n• Digital art displays\n• Rotating monthly exhibitions\n• Artist interviews & stories\n\n🎓 **Learn:**\n• Modern art movements\n• Artist techniques & inspirations\n• Contemporary culture reflection\n• Modern creative expression\n• Art market & valuation\n\n📸 **Special Feature:** Monthly rotating exhibitions - always something new!\n\n💡 **Best For:** Art lovers, creative professionals\n\nInterested in other exhibitions?`;
        } else {
            response = `🎨 **ALL 5 EXHIBITIONS:**\n\n1️⃣ **Ancient Egypt** (Ground Floor)\n   • 500+ artifacts from 3000BC-30BC\n   • 1.5-2 hours\n\n2️⃣ **Modern Art Gallery** (First Floor)\n   • 300+ contemporary artworks\n   • 1-1.5 hours\n\n3️⃣ **Interactive Technology Zone** (Second Floor)\n   • 40+ interactive stations\n   • 1-2 hours\n   • VR history tours!\n\n4️⃣ **Natural History Section** (Second Floor)\n   • 800+ specimens (dinosaurs, fossils!)\n   • 1.5-2 hours\n\n5️⃣ **Cultural Heritage Wing** (Third Floor)\n   • 600+ cultural artifacts\n   • Weekend cultural performances\n   • 1.5-2 hours\n\n⏱️ **Total Time:** 6-8 hours all exhibitions\n💰 **Cost:** ₹1,670 (all included)\n\nAsk about any specific exhibition!`;
        }
    }

    // Ticket price questions
    else if (message.includes("price") || message.includes("cost") || message.includes("how much")) {
        if (message.includes("adult")) {
            response = `💰 **ADULT TICKET:**\n• ₹${knowledgeBase.tickets.adult.priceINR} (${knowledgeBase.tickets.adult.price} USD)\n• Full day all exhibitions\n• Age: 13+ years\n• Includes: WiFi, restrooms\n\n✨ **Add-ons:**\n• Audio Guide: ₹200\n• Premium Guide: ₹500\n• Specialized Tour: ₹800\n\nReady to book?`;
        } else if (message.includes("child")) {
            response = `💰 **CHILD TICKET:**\n• ₹${knowledgeBase.tickets.child.priceINR} (${knowledgeBase.tickets.child.price} USD)\n• Age: 3-12 years\n• All exhibitions + activity booklet\n• Includes: Kids play area\n\n✨ **Why Children Love It:**\n✓ Interactive exhibits\n✓ Activity booklets\n✓ Kids play area\n✓ Dinosaur displays\n✓ Hands-on learning\n\nBook now?`;
        } else if (message.includes("family")) {
            response = `💰 **FAMILY PACKAGE (BEST VALUE):**\n• ₹${knowledgeBase.tickets.family.priceINR} (${knowledgeBase.tickets.family.price} USD)\n• Includes: 2 adults + 3 children\n• Free guided tour\n• Free parking (3 hours)\n\n💎 **Savings:** ₹665 compared to individual tickets (14% off!)\n\n✅ **Perfect for family days!**\n\nBook family package?`;
        } else if (message.includes("group")) {
            response = `💰 **GROUP PACKAGE (10+ PEOPLE):**\n• ₹${knowledgeBase.tickets.group.priceINR} per person (${knowledgeBase.tickets.group.price} USD)\n• 20% discount from regular price\n• Dedicated group guide\n• Free parking\n• Café discount\n\n👥 **How it Works:**\n• Minimum 10 people\n• Group guide included\n• Priority entry\n• Reserved rest areas\n\nBook your group now?`;
        } else {
            response = `💰 **ALL TICKET PRICES:**\n\n🎫 **Adult:** ₹1,670 ($20)\n👶 **Child (3-12):** ₹835 ($10)\n👴 **Senior (65+):** ₹1,252.50 ($15)\n👨‍👩‍👧 **Family (2+3):** ₹4,175 ($50) - **SAVE ₹665!**\n👥 **Group (10+):** ₹1,503/person ($18) - **20% OFF**\n🎫 **3-Day Pass:** ₹3,750 ($45)\n\n💳 **Payment:** UPI, Card, Cash, Net Banking\n\nWhich ticket interests you?`;
        }
    }

    // Museum hours and about
    else if (message.includes("hour") || message.includes("open") || message.includes("close") || message.includes("timing")) {
        response = `🕘 **MUSEUM HOURS & INFO:**\n\n📅 **Operating Days:**\n   • Tuesday to Sunday: ${knowledgeBase.museum.hours}\n   • Closed: Mondays\n   • Special holidays: Call ahead\n\n📍 **Location:**\n   ${knowledgeBase.museum.address}\n\n📞 **Contact:**\n   • Phone: ${knowledgeBase.museum.phone}\n   • Email: ${knowledgeBase.museum.email}\n\n🚗 **Parking:** Free (3-5 hours)\n📱 **WiFi:** Available throughout\n\n⏰ **Best Time to Visit:**\n   • Weekdays: Less crowded\n   • Afternoon (2-4 PM): Peak hours\n   • Morning (9-11 AM): Recommended\n\nWant to book tickets now?`;
    }

    // Payment methods
    else if (message.includes("payment") || message.includes("pay") || message.includes("method")) {
        response = `💳 **SECURE PAYMENT METHODS:**\n\n📱 **UPI (Instant)** - RECOMMENDED\n   • Google Pay\n   • PhonePe\n   • Paytm\n   • QR code scanning\n   • Real UPI ID: maharshipatel01102005@okaxis\n\n💳 **Cards**\n   • Visa, Mastercard\n   • RuPay cards\n   • Debit & Credit\n\n🏦 **Net Banking**\n   • All major Indian banks\n   • Secure transaction\n\n💰 **Cash**\n   • At museum counter\n   • No online booking needed\n\n✅ **All payments are:**\n   • Instant processing\n   • Secure encryption\n   • Receipt provided\n   • Refund eligible\n\nWhich method do you prefer?`;
    }

    // Facilities
    else if (message.includes("facility") || message.includes("facilities") || message.includes("amenities") || message.includes("what facilities")) {
        response = `🏢 **MUSEUM FACILITIES & AMENITIES:**\n\n🚗 **Parking:** Free (3-5 hours)\n♿ **Accessibility:** Full wheelchair access, ramps, elevators\n📱 **Technology:** Free WiFi throughout\n🎧 **Guides:** Audio guides (₹200) & expert guides (₹500)\n🍽️ **Dining:** Cafeteria, restaurant, vending machines\n🛍️ **Shopping:** Gift shop, bookstore (10% discount)\n🚻 **Restrooms:** On every floor, wheelchair accessible\n⚕️ **Medical:** First aid, wheelchair rental\n👶 **Kids:** Play area, activity booklets\n💼 **Lockers:** Free storage for bags\n📸 **Photography:** Designated photo zones\n☕ **Rest Areas:** AC-cooled seating areas\n\n✨ **Special Services:**\n   ✓ Wheelchair rental (free)\n   ✓ Baby change facilities\n   ✓ Lost & found\n   ✓ Information desk\n   ✓ Special event hosting\n\nPerfect for comfortable, accessible visits!`;
    }

    // Booking questions
    else if (message.includes("book") || message.includes("ticket") || message.includes("reservation")) {
        response = `🎫 **HOW TO BOOK YOUR TICKETS:**\n\n1️⃣ **Choose Ticket Type**\n   • Adult (13+): ₹1,670\n   • Child (3-12): ₹835\n   • Senior (65+): ₹1,252.50\n   • Family: ₹4,175 (2+3)\n   • Group (10+): ₹1,503/person\n\n2️⃣ **Select Visit Details**\n   • Date\n   • Time slot (9 AM - 5 PM)\n   • Number of tickets\n\n3️⃣ **Choose Add-ons (Optional)**\n   • Audio guide: ₹200\n   • Premium guide: ₹500\n   • Specialist tour: ₹800\n\n4️⃣ **Payment Method**\n   • UPI (fastest)\n   • Card\n   • Cash at counter\n   • Net banking\n\n5️⃣ **Confirmation**\n   • Digital ticket sent\n   • QR code for entry\n   • Instant receipt\n\n6️⃣ **Visit Museum**\n   • Show QR code at entrance\n   • Get visitor maps\n   • Enjoy your day!\n\n💡 **Pro Tip:** Book with Premium Guide (₹500) to understand 5000 years of history!\n\nReady to book? Say \"Book [ticket type]\"`;
    }

    // User's bookings
    else if (message.includes("my booking") || message.includes("my ticket") || message.includes("my reservation")) {
        if (userBookings && userBookings.length > 0) {
            const booking = userBookings[0];
            response = `📋 **YOUR LATEST BOOKING:**\n\n🎫 Ticket Type: ${booking.ticketType}\n👥 Quantity: ${booking.ticketCount}\n📅 Visit Date: ${new Date(booking.visitDate).toLocaleDateString('en-IN')}\n🕐 Visit Time: ${booking.visitTime}\n💰 Amount Paid: ₹${booking.totalPriceINR.toFixed(2)}\n✅ Status: ${booking.status.toUpperCase()}\n\n📌 **Next Steps:**\n${booking.status === 'pending' ? '⏳ Waiting for confirmation' : '✨ Ready to visit! Show QR code at entrance'}\n\n❓ Questions? Say "Help" or "Budget planning"`;
        } else {
            response = `📋 **NO BOOKINGS YET**\n\nYou haven't made any bookings. Ready to explore 5000 years of history?\n\n💡 **Popular Options:**\n1. Quick visit (2 hrs) - ₹1,670\n2. Complete visit (6-8 hrs) - ₹1,670\n3. With premium guide - ₹2,170\n4. Family package - ₹4,175\n\nWhich interests you? Say "Book [type]"`;
        }
    }

    // Statistics
    else if (message.includes("how many") || message.includes("statistics") || message.includes("total booking")) {
        if (stats) {
            response = `📊 **MUSEUM STATISTICS:**\n\n🎫 Total Bookings: ${stats.totalBookings || 0}\n✅ Confirmed: ${stats.confirmedBookings || 0}\n⏳ Pending: ${stats.pendingBookings || 0}\n🚫 Cancelled: ${stats.cancelledBookings || 0}\n\n💰 **Financial:**\n   • Total Revenue: ₹${(stats.totalRevenue || 0).toFixed(2)}\n   • Avg Booking Value: ₹${(stats.totalRevenue / Math.max(stats.totalBookings, 1)).toFixed(2)}\n\n👥 **Popular Tickets:**\n   • Adult: Most popular\n   • Family: High value bookings\n\n📈 Visitor Trends: Growing interest in history!`;
        } else {
            response = `📊 **UNABLE TO FETCH STATISTICS**\n\nPlease try again or contact us.\nOr say "Help" for other questions!`;
        }
    }

    // About museum
    else if (message.includes("about") || message.includes("what is museum") || message.includes("museum info")) {
        response = `🏛️ **ABOUT OUR MUSEUM:**\n\n📌 **Overview:**\n${knowledgeBase.museum.about}\n\n📊 **Quick Facts:**\n• Established: 1985\n• Artifacts: 50,000+\n• Annual Visitors: 500,000+\n• Exhibitions: 5 major collections\n• Historical Span: 3000 BC to Present\n• Size: Large (requires 6-8 hours)\n\n🎯 **Our Mission:**\n   Preserve and share humanity's cultural heritage across 5000 years\n\n✨ **What Makes Us Special:**\n   ✓ Artifacts spanning millennia\n   ✓ Interactive exhibits\n   ✓ Expert guides available\n   ✓ Educational programs\n   ✓ Cultural events & performances\n\n📍 **Location:** ${knowledgeBase.museum.address}\n📞 **Phone:** ${knowledgeBase.museum.phone}\n📧 **Email:** ${knowledgeBase.museum.email}\n\n💡 Want to explore? Say "Budget planning" or "Visit plans"!`;
    }

    // Help
    else if (message.includes("help") || message.includes("assist") || message.includes("what can you do")) {
        response = `🤖 **ADVANCED MUSEUM ASSISTANT - HERE TO HELP!**\n\n💰 **BUDGET & COST PLANNING**\n   • How much to spend?\n   • Cost for all exhibitions?\n   • Family budget?\n   • Group discounts?\n\n🎓 **HISTORICAL INFORMATION**\n   • 5000 years of history\n   • Ancient Egypt to modern art\n   • Historical periods\n   • Artifact details\n\n⏰ **VISIT PLANNING**\n   • Duration needed?\n   • Best visit plans\n   • Exhibition details\n   • Time management\n\n🎫 **TICKETING & BOOKING**\n   • Ticket prices\n   • Booking process\n   • Payment methods\n   • Group bookings\n\n🏢 **FACILITIES & AMENITIES**\n   • What's available?\n   • Accessibility\n   • Parking & dining\n   • Special services\n\n📊 **YOUR ACCOUNT**\n   • Check bookings\n   • View history\n   • Statistics\n\n❓ **EXAMPLES TO ASK:**\n   • \"How much do I need to spend to know all history?\"\n   • \"What's a budget for family of 4?\"\n   • \"Which exhibitions should we visit?\"\n   • \"How long do we need?\"\n   • \"Are there group discounts?\"\n\nWhat can I help you with?`;
    }

    // Default response for unknown questions
    else {
        response = `🤔 **I MIGHT HAVE MISUNDERSTOOD...**\n\nLet me help! You can ask me about:\n\n💰 **Budget Planning** - \"How much for complete museum history?\"\n🎓 **History & Exhibitions** - \"Tell me about Ancient Egypt\"\n⏰ **Visit Duration** - \"How long to see everything?\"\n🎫 **Tickets & Booking** - \"What are ticket prices?\"\n👥 **Groups** - \"Do you have group discounts?\"\n🏢 **Facilities** - \"What amenities do you have?\"\n📞 **Contact** - \"What are your hours?\"\n\nAlternatively, try rephrasing your question!\n\nWhat would you like to know?`;
    }

    return response;
}

module.exports = { knowledgeBase, generateChatbotResponse };
