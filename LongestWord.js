//* Programming Question: Longest word in a String 

//? Q: write a function findLongestEord that takes a string as input and returns the longest word in the string.
// If there are multiple longest words, return the first one encountered.



const findLongestWord = (Str) => {
    if (Str.trim().length == 0){
        return false;
    }

    strArr = Str.split(" ");
    console.log(strArr);
}
console.log (
    findLongestWord("Watch Thap Techinal JavaScritpt course on youtube")
);