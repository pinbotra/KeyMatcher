const circle = document.getElementById('circle');
const letterspin = document.getElementById('letter');
const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

let currentLetter = getRandomLetter(null);
letterspin.textContent = currentLetter;

function getRandomLetter(previous) {
    let newLetter;

    do {
        newLetter = alphabet[Math.floor(Math.random() * alphabet.length)];
    } while (newLetter === previous);

    return newLetter; 
}

function flashColor(classname) { 
    circle.classList.remove("correct", "incorrect");
    circle.classList.add(classname);

    setTimeout(() => {
        circle.classList.remove(classname);
    }, 500);
}

function handleKeyPress(key) {
    key = key.toLowerCase();

    if (!key.match(/^[a-z]$/)) {
        flashColor("incorrect");
        return;
    }

    if (key === currentLetter.toLowerCase()) {
        flashColor("correct");

        currentLetter = getRandomLetter(currentLetter);
        letterspin.textContent = currentLetter;
    } else {
        flashColor("incorrect");
    }
}

document.addEventListener("keydown", (e) => {
    handleKeyPress(e.key);
});