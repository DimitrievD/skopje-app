"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SampleDataService = void 0;
const database_1 = require("../../config/database");
class SampleDataService {
    static async createSampleEvents() {
        console.log('Creating sample events with proper date/time formatting...');
        const sampleEvents = [
            {
                name: 'Skopje Jazz Festival',
                description: 'Annual jazz festival featuring local and international artists',
                start_date: '2025-07-15',
                end_date: '2025-07-17',
                start_time: '19:00',
                end_time: '23:00',
                location: 'Macedonia Opera and Ballet',
                address: 'Bul. Goce Delčev 6, Skopje 1000',
                latitude: 41.9981,
                longitude: 21.4254,
                price: 25.00,
                currency: 'EUR',
                capacity: 500,
                is_featured: true,
                creator_id: 1
            },
            {
                name: 'Old Bazaar Cultural Walk',
                description: 'Guided tour through the historic Old Bazaar district',
                start_date: '2025-07-10',
                end_date: '2025-07-10',
                start_time: '10:00',
                end_time: '12:00',
                location: 'Old Bazaar',
                address: 'Čaršija, Skopje 1000',
                latitude: 41.9981,
                longitude: 21.4356,
                price: 10.00,
                currency: 'EUR',
                capacity: 30,
                is_featured: false,
                creator_id: 1
            },
            {
                name: 'Matka Canyon Day Trip',
                description: 'Full day outdoor adventure at Matka Canyon',
                start_date: '2025-07-20',
                end_date: '2025-07-20',
                start_time: '08:00',
                end_time: '18:00',
                location: 'Matka Canyon',
                address: 'Matka, North Macedonia',
                latitude: 41.9447,
                longitude: 21.2947,
                price: 35.00,
                currency: 'EUR',
                capacity: 25,
                is_featured: true,
                creator_id: 1
            },
            {
                name: 'Vodno Mountain Hike',
                description: 'Morning hike to the Millennium Cross',
                start_date: '2025-07-12',
                end_date: '2025-07-12',
                start_time: '06:00',
                end_time: '10:00',
                location: 'Mount Vodno',
                address: 'Vodno, Skopje',
                latitude: 41.9447,
                longitude: 21.4089,
                price: 0.00,
                currency: 'EUR',
                capacity: 50,
                is_featured: false,
                creator_id: 1
            },
            {
                name: 'Wine Tasting Evening',
                description: 'Macedonian wine tasting with local sommeliers',
                start_date: '2025-07-25',
                end_date: '2025-07-25',
                start_time: '19:30',
                end_time: '22:00',
                location: 'Vino Bar',
                address: 'Makedonija 17, Skopje 1000',
                latitude: 41.9981,
                longitude: 21.4254,
                price: 20.00,
                currency: 'EUR',
                capacity: 40,
                is_featured: true,
                creator_id: 1
            },
            {
                name: 'City Center Food Tour',
                description: 'Explore Skopje through its traditional cuisine',
                start_date: '2025-08-01',
                end_date: '2025-08-01',
                start_time: '18:00',
                end_time: '21:00',
                location: 'Macedonia Square',
                address: 'Плоштад Македонија, Skopje 1000',
                latitude: 41.9973,
                longitude: 21.4280,
                price: 30.00,
                currency: 'EUR',
                capacity: 20,
                is_featured: false,
                creator_id: 1
            },
            {
                name: 'Weekend Art Workshop',
                description: 'Two-day pottery and painting workshop',
                start_date: '2025-07-26',
                end_date: '2025-07-27',
                start_time: '09:00',
                end_time: '17:00',
                location: 'Art Studio Skopje',
                address: 'Bul. Partizanski Odredi 24, Skopje',
                latitude: 41.9973,
                longitude: 21.4189,
                price: 45.00,
                currency: 'EUR',
                capacity: 15,
                is_featured: true,
                creator_id: 1
            },
            {
                name: 'Traditional Music Concert',
                description: 'Evening of traditional Macedonian folk music',
                start_date: '2025-08-05',
                end_date: '2025-08-05',
                start_time: '20:00',
                end_time: '22:30',
                location: 'Cultural Center',
                address: 'Ul. Dimče Mirčev 4, Skopje',
                latitude: 41.9936,
                longitude: 21.4314,
                price: 15.00,
                currency: 'EUR',
                capacity: 100,
                is_featured: false,
                creator_id: 1
            }
        ];
        for (const event of sampleEvents) {
            try {
                await (0, database_1.query)(`
                    INSERT OR REPLACE INTO events (
                        name, description, start_date, end_date, start_time, end_time,
                        location, address, latitude, longitude, price, currency,
                        capacity, is_featured, creator_id, status
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'active')
                `, [
                    event.name,
                    event.description,
                    event.start_date,
                    event.end_date,
                    event.start_time,
                    event.end_time,
                    event.location,
                    event.address,
                    event.latitude,
                    event.longitude,
                    event.price,
                    event.currency,
                    event.capacity,
                    event.is_featured,
                    event.creator_id
                ]);
                console.log(`✅ Created event: ${event.name}`);
            }
            catch (error) {
                console.error(`❌ Error creating event ${event.name}:`, error);
            }
        }
        console.log('Sample events creation completed!');
    }
}
exports.SampleDataService = SampleDataService;
//# sourceMappingURL=sampleDataService.js.map