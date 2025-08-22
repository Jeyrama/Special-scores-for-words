/*
We define a special score for a word (ssw) as follows. 
We multiply the corresponding ASCII decimal code for each letter of the word by 
its respective frequency of this letter in the word, collect these addens and sum them up.

For example, for the word investigation, we have the respective ASCII codes and frequencies for each letter:
Letter    ASCII decimal code        Letter Frequency (in "investigation")
 i             105                            3
 n             110                            2
 t             116                            2
 a              97                            1
 e             101                            1
 g             103                            1
 o             111                            1
 s             115                            1
 v             118                            1

So the ssw for this word will be:
ssw = 105 * 3 + 110 * 2 + 116 * 2 + 97 * 1 + 101 * 1 + 103 * 1 + 111 * 1 + 115 * 1 + 118 * 1 = 1412

Task:
  Complete the function that receives two arguments,
    number of letters, num_let
    maximum special score max_ssw for the word

You were also provided with a list of 2000 words of the Oxford Dictionary Of English (U.K. English).
The function should output a word from the database of 2000 words that has the highest possible ssw of the given number of letters but smaller or equal to the given max_ssw.
If we have more than one word with the same number of letters, num_let, and the same special score, ssw, choose the largest word in lexicographical order.
If there are no words in the database that satisfies the given num_let and max_ssw, return None in Python, nil in Ruby, null in JavaScript.

Example:
Let's see some cases:

num_let = 8
max_ssw = 888
# There are three words with 8 letters and with ssw == 888
#   "question", "security" and "southern"
# The list of these words sorted with its respective ssw is 
#   [(888, "question"), (888, "security"), (888, "southern")],
# "southern" should be chosen

num_let = 9
max_ssw = 500
# The word of 9 letters with minimum ssw is "candidate" with ssw = 925
# There are no 9 letter words with less than or equal to 500 ssw
# Should return None in Python, nil in Ruby, null in JavaScript

We may have the case when the all the words of certain number of letters are below max_ssw.

num_let = 7
max_ssw = 1412
# Should return "support"
# "support" is the word of 7 letters with highest ssw (797)
*/


// Solution

const score = word => [ ...word ].reduce((a, b) => a + b.charCodeAt(0), 0);
const findWord = (() => {
  
  let cache = [];
  
  for (let word of wordList) {
    cache[word.length] = cache[word.length] || [];
    cache[word.length].push([ score(word), word ]);
  }
  
  return (num_let, max_ssw) => {
    
    let match = cache[num_let]
      .filter(p => p[0] <= max_ssw)
      .sort((a, b) => (a[0] - b[0]) || a[1].localeCompare(b[1]))
      .pop();
    
    return match ? match[1] : null;
    
  }
  
})();

// or

let wordMap = getWordMap()

function findWord(numLet, maxSsw) {
    for (let [k, v] of wordMap) {
        if (k > maxSsw) { continue }
        for (let s of v) {
            if (s.length == numLet) { return s }
        }
    }
    return null
}

function getWordMap() {
    let map = new Map()
    for (let s of wordList) {
        let ssw = 0
        for (let c of s) { ssw += c.codePointAt(0) }
        if (map.has(ssw)) { map.get(ssw).unshift(s) } 
        else              { map.set(ssw, [s]) }
    }
    return new Map(Array.from(map).sort((a, b) => b[0] - a[0]))
}