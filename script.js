const inputWord = document.getElementById("inputWord");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");

checkBtn.addEventListener("click", () => {
    const word = inputWord.value.trim().toLowerCase();
    if (word === "") {
        result.textContent = "please enter a word.";
        return;
    
    }

    const reversed = word.split("").reverse().join("");
    if ( word === reversed) {
        result.textContent = `"${word}" is a palindrome.`;
     } else {
            result.textContent = `"${word}" is not  a palindrome.`;
        }
    
})