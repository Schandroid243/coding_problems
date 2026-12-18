/*
    Regroupe les mots qui sont des anagrammes les un des autres.
*/

function groupAnagrams(strs) {
  const idx = (ch) => ch.charCodeAt(0) - 97;
  const groups = new Map(); // Signature -> liste de mots

  for (const word of strs) {
    // 1. Fréquence des lettres du mot (brique A)
    const count = new Array(26).fill(0);
    // ???
    for (const letters of word) count[idx(letters)]++;

    // 2. Signature
    const key = count.join("#"); // ???
    // 3. Ajouter le mot au bon groupe (brique E : get / set
    // ???
    const bucket = groups.get(key) ?? [];
    bucket.push(word);
    groups.set(key, bucket);
  }
  return [...groups.values()];
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
console.log(groupAnagrams([""])); // [ [ '' ] ]
console.log(groupAnagrams(["a"])); // [ [ 'a' ] ]
