const candidates = [
    'Le Filip',
    'Ruby On The Nail',
    'Leona Winter',
    'Lula Strega',
    'Misty Phoenix',
    'Perseo',
    'Norma Bell',
    'Edeha Noire',
    'Magnetica',
    'Afrodite Amour'
];

// Étape 1
console.log("Étape 1");
console.log(candidates[0]);
// Étape 2
console.log("Étape 2");
console.log(candidates[7]);
// Étape 3
console.log("Étape 3");
for (let i = 0; i < candidates.length; i++) {
    console.log(candidates[i]);
}
// Étape 4 bonus
console.log("Étape 4 bonus");
for (let i = 0; i < candidates.length; i++) {
    const candidat = document.createElement("li");
    candidat.textContent = candidates[i];
    document.getElementById("candidates").appendChild(candidat);
}

