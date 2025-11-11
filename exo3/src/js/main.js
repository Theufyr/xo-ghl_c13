const fs = require('fs');
const filepath = 'exo3/src/js/datas/data.json';

const content = fs.readFileSync(filepath, {encoding: 'utf8', flag: 'r'});
const data = JSON.parse(content);
// write your code bellow
// Étape 1
console.log("Étape 1");
console.log(typeof data);
// Étape 2
console.log("Étape 2");
console.log(data[0]);
// Étape 3
console.log("Étape 3");
console.log(data.length);
// Étape 4
console.log("Étape 4");
console.log(data[4]);
// Étape 5
let ageAverage = [0, 0];
for (let i = 0; i < data.length; i++) {
    ageAverage[0] += data[i].age;
    ageAverage[1]++;
}
console.log(ageAverage[0] / ageAverage[1]);