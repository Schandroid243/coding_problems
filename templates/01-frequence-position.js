// BRIQUE 1 - Tableaux de fréquence et de position
// Quand : < lowercase English letters > (26 cases), valeurs bornées (ex. 0..100),
// < compter >, < anagramme >, < première / dernière occurence >, < unique >.

const idx = (ch) => ch.charCodeAt(0) - 97; //'a' -> 0 ... 'z' -> 25

// A. Fréquence : combien de fois chaque lettre apparaît

function frequency(s) {
  const count = new Array(26).fill(0);
  for (const ch of s) count[idx(ch)]++;
  return count;
}

// B. Dernière position : on écrase à chaque passage, il reste la dernière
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

// E. Valeurs non bornés (entiers quelconques, mots) : même idée avec une Map
function frequencyMap(items) {
  const count = new Map();
  for (const x of items) count.set(x, (count.get(x) ?? 0) + 1);
  return count;
}

/* VARIANTES
 * - Deux passages : 1) remplir le tableau, 2) relire la chaîne DANS L'ORDRE 
    pour trouver le premier élément qui satisfait la condition.
 * - Signature : count.join('#') transforme une fréquence en clé de Map
     pour regrouper des chaînes qui ont les mêmes lettres.
 * - Valeurs bornées 0..100 : new Array(101).fill(0) au lieu d'une Map.
 *
 * ERREURS CLASSIQUES
 * - Positions initialisées à 0 : 0 est un index valide -> utiliser -1.
 * - Calculer un index sans s'en servir (Partition Labels).
 * - join() sans séparateur : [1, 11] et [11, 1] donnent tous deux "111".
*/
