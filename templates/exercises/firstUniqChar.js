//First Unique Characters

function firstUniqChar(s) {
  const idx = (ch) => ch.charCodeAt(0) - 97;

  // Passage 1 : remplir le tableau
  const count = new Array(26).fill(0);
  for (const ch of s) {
    count[idx(ch)]++;
  }

  // Passage 2 : relire la chaîne DANS L'ORDRE
  for (let i = 0; i < s.length; i++) {
    if (count[idx(s[i])] === 1) return i; // Pourquoi égal 1 parce que l'on recherche juste l'index du caractère qui a une seule occurence.
  }
  return -1;
}

// O(n) time, two passes; O(1) extra space; because the count array has a fixed size of 26.

console.log(firstUniqChar("leetcode")); // 0
console.log(firstUniqChar("loveleetcode")); // 2
console.log(firstUniqChar("aabb")); // -1
