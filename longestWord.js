function longestWord(sentence) {
    let words = sentence.replace(/[^a-zA-Z ]/g, "").split(" ");
    let longest = "";

    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}

console.log(longestWord("Hello!!! Welcome to JavaScript-world."));
