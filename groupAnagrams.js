function groupAnagrams(words) {
    let map = {};

    for (let word of words) {
        // Step 1: key तयार करा
        let key = word.split('').sort().join('');

        // Step 2: group करा
        if (!map[key]) {
            map[key] = [];
        }
        map[key].push(word);
    }

    return Object.values(map);
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));



