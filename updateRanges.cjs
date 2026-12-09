const fs = require('fs');
const file = 'c:/Users/kamak/Development/JepoardyTemplate/src/data/jeopardyData.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

const getRange = (yearStr) => {
    if (yearStr.includes('BC')) return '1550 BC - 1451 BC';
    const year = parseInt(yearStr);

    // As per user request: "Anything pre-1900"
    if (isNaN(year) || year >= 1900) return null;

    for (let start = 1501; start <= 1900; start += 50) {
        if (year >= start && year <= start + 49) {
            return `${start}-${start + 49}`;
        }
    }
    for (let start = 1001; start <= 1500; start += 50) {
        if (year >= start && year <= start + 49) {
            return `${start}-${start + 49}`;
        }
    }
    return null;
};

data.forEach(cat => {
    cat.questions.forEach(q => {
        const range = getRange(q.answer);
        if (range) {
            q.acceptedRange = range;
        } else {
            delete q.acceptedRange;
        }
    });
});

fs.writeFileSync(file, JSON.stringify(data, null, 4));
console.log("Data migration complete: Added acceptedRange ONLY for pre-1900 items!");
