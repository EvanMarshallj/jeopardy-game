const fs = require('fs');
const file = 'c:/Users/kamak/Development/JepoardyTemplate/src/data/jeopardyData.json';
const data = JSON.parse(fs.readFileSync(file, 'utf8'));

data.forEach(cat => {
    cat.questions.forEach(q => {
        if (q.id === 'q-char-3') {
            q.isDailyDouble = true;
        }
    });
});

fs.writeFileSync(file, JSON.stringify(data, null, 4));
console.log("Added Daily Double!");
