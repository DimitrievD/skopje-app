// Quick test of date parsing
const { parseISO, isValid, parse } = require('date-fns');

const parseDate = (dateString, timeString) => {
  if (!dateString) return null;
  
  try {
    let parsedDate;
    
    // Case 1: ISO 8601 format (e.g., "2025-06-30T00:00:00.000Z")
    if (dateString.includes('T') && (dateString.includes('Z') || dateString.includes('+'))) {
      parsedDate = parseISO(dateString);
      if (isValid(parsedDate)) {
        return parsedDate;
      }
    }
    
    // Case 2: Date with time string (e.g., "2025-06-30" + "18:00")
    if (timeString) {
      const dateTimeString = `${dateString}T${timeString}`;
      parsedDate = parseISO(dateTimeString);
      if (isValid(parsedDate)) {
        return parsedDate;
      }
    }
    
    // Case 3: Date only in YYYY-MM-DD format
    if (dateString.match(/^\d{4}-\d{2}-\d{2}$/)) {
      parsedDate = parseISO(dateString);
      if (isValid(parsedDate)) {
        return parsedDate;
      }
    }
    
    console.warn(`Unable to parse date: ${dateString}`);
    return null;
  } catch (error) {
    console.warn(`Error parsing date: ${dateString}`, error);
    return null;
  }
};

// Test with actual API data
const testCases = [
  { startDate: "2025-06-30T00:00:00.000Z", startTime: "18:00" },
  { startDate: "2025-07-03T00:00:00.000Z", startTime: "19:30" },
  { startDate: "2025-07-05T00:00:00.000Z", startTime: "20:30" },
];

console.log('Testing date parsing with real API data:');
testCases.forEach((testCase, index) => {
  const { startDate, startTime } = testCase;
  const parsedStart = parseDate(startDate, startTime);
  console.log(`Test ${index + 1}:`);
  console.log(`  Input: startDate="${startDate}", startTime="${startTime}"`);
  console.log(`  Parsed: ${parsedStart}`);
  console.log(`  Valid: ${isValid(parsedStart)}`);
  console.log();
});
