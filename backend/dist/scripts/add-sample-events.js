"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const sampleDataService_1 = require("../services/sampleDataService");
async function addSampleEvents() {
    try {
        console.log('🎉 Adding sample events for calendar testing...');
        await sampleDataService_1.SampleDataService.createSampleEvents();
        console.log('✅ Sample events added successfully!');
        process.exit(0);
    }
    catch (error) {
        console.error('❌ Error adding sample events:', error);
        process.exit(1);
    }
}
addSampleEvents();
//# sourceMappingURL=add-sample-events.js.map