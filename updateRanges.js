const fs = require('fs');
const file = 'c:/Users/kamak/Development/JepoardyTemplate/src/data/jeopardyData.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const getRange = (yearStr) => {
    if (yearStr.includes('BC')) return '1550 BC - 1451 BC';
    const year = parseInt(yearStr);
    if (isNaN(year)) return '';
    for (let start = 1501; start <= 2100; start += 50) {
        if (year >= start && year <= start + 49) {
            return `${start}-${start + 49}`;
        }
    }
    // Handle earlier years like prior to 1501 just in case
    for (let start = 1001; start <= 1500; start += 50) {
        if (year >= start && year <= start + 49) {
            return `${start}-${start + 49}`;
        }
    }
    return '';
};

data.forEach(cat => {
    cat.questions.forEach(q => {
        q.acceptedRange = getRange(q.answer);
    });
});

fs.writeFileSync(file, JSON.stringify(data, null, 4));
console.log("Data migration complete: Added acceptedRange!");
