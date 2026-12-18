//Fichier de comparaison pour se rappeller

const idx = (ch) => ch.charCodeAt(0) - 97;
// A. Fréquence : combien de fois chaque lettre apparaît
function frequency(s) {
  const count = new Array(26).fill(0);
  for (const ch of s) count[idx(ch)]++;
  return count;
}

// B. Dernière position : on n'écrase à chaque passage, il reste la dernière

function lastPosition(s) {
  const last = new Array(26).fill(-1);
  for (let i = 0; i < s.length; i++) last[idx(s[i])] = i;
  return last;
}

// C. Première position : on n'écrit que si la case est encore vide
function firstPosition(s) {
  const first = new Array(26).fill(-1);
  for (let i = 0; i < s.length; i++) {
    if (first[idx(s[i])] === -1) first[idx(s[i])] = i;
  }
  return first;
}

// D. Mêmes lettres (anagramme) : +1 pour a, -1 pour b, tout doit revenir à 0
function sameLetters(a, b) {
  if (a.length !== b.length) return false;
  const count = new Array(26).fill(0);
  for (let i = 0; i < a.length; i++) {
    count[idx(a[i])]++;
    count[idx(b[i])]--;
  }
  return count.every((c) => c === 0);
}

// E. Valeurs non bornées (entiers quelconques, mots) : même idée avec une Map
function frequencyMap(items) {
  const count = new Map();
  for (const x of items) count.set(x, (count.get(x) ?? 0) + 1);
  return count;
}

console.log(frequency("aab").slice(0, 2));
console.log(lastPosition("abca")[0]);
console.log(firstPosition("abca")[0], firstPosition("abca")[2]);
console.log(sameLetters("listen", "silent"));
console.log(frequencyMap([1, 2, 1]).get(1));
