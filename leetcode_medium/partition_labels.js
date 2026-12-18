/*
    You are given a string s. We want to partition the string into as many parts as possible so 
    that each letter appears in at most one part. 
    For example, the string "ababcc" can be partitioned into ["abab", "cc"], but partitions 
    such as ["aba", "bcc"] or ["ab", "ab", "cc"] are invalid.

    Note that the partition is done so that after concatenating all the parts in order, 
    the resultant string should be s.

    Return a list of integers representing the size of these parts.

    

    Example 1:

    Input: s = "ababcbacadefegdehijhklij"
    Output: [9,7,8]
    Explanation:
    The partition is "ababcbaca", "defegde", "hijhklij".
    This is a partition so that each letter appears in at most one part.
    A partition like "ababcbacadefegde", "hijhklij" is incorrect, because it splits s into less parts.
    Example 2:

    Input: s = "eccbbbbdec"
    Output: [10]
    

    Constraints:

    1 <= s.length <= 500
    s consists of lowercase English letters.
*/

/*
    1. Contraintes (taille de n, valeurs, mémoire) -> ce qu'elles imposent:

    => La chaîne de caractères ne peut pas être vide, 
    => 3 boucles DP 2D/3D
    => 26 possibilités, tableau de 26 cases.

    2. Énoncé (ce qu'on demande vraiment) -> indice :

    Si une partie contient un a, elle doit contenir tous les a de la chaîne, jusqu'au dernier.

    3. Mots pièges :
    as many part as possible entre autre, il faut couper dès que c'est possible
    
    Pattern choisi, et pourquoi : 
    Greedy parce que c'est un raisonnement de portée maximale qu'on repousse en avançant

    Temps : reconnaissance du pattern 40 min / code ... min
    Réussi seul ? non / avec indice / oui / avec aide
*/

function partitionLabels(s) {
  //1. Pour chaque lettre, retenir une information dans un tableau de 26 cases
  const last = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) {
    // Que ranger ici
    const index = s.charCodeAt(i) - "a".charCodeAt(0);
    last[index] = i;
  }

  //2. Parcourir la chaîne en repoussant la fin de la partie courante
  const sizes = [];
  let start = 0;
  let end = 0;
  for (let i = 0; i < s.length; i++) {
    //Comment la lettre s[i] peut-elle être repousser end ?
    const index = s.charCodeAt(i) - 97;
    end = Math.max(end, last[index]);
    if (i === end) {
      //On coupe : que pousser dans sizes, et où recommencer la partie suivante ?
      sizes.push(end - start + 1);
      start = i + 1;
    }
  }
  return sizes;
}

const s = "ababcbacadefegdehijhklij";

console.log(partitionLabels(s));
