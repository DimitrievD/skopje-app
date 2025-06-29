import { SampleDataService } from '../services/sampleDataService';

async function addSampleEvents() {
    try {
        console.log('🎉 Adding sample events for calendar testing...');
        await SampleDataService.createSampleEvents();
        console.log('✅ Sample events added successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Error adding sample events:', error);
        process.exit(1);
    }
}

addSampleEvents();
