"use strict";
let present = [];
let future = [];
let changing = false;
const submit = document.querySelector('#submit');
const input = document.querySelector('#word-input');
const error = document.querySelector('#error-message');
const result = document.querySelector('#result');
submit.addEventListener('click', () => { addLine(input.value); });
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        addLine(input.value);
    }
});
let counter = 0;
function addLine(words) {
    if (words.split(' ').length !== 3) {
        error.textContent = `Invalid line:  ${words}`;
        throw new Error('Invalid line: ' + words);
    }
    counter++;
    if (counter > 6) {
    error.textContent = 'You have already entered 6 lines, refresh to cast again.';
    return;
    }
    let line = 6;
    words.split(' ').forEach((word) => {
        let index = 0;
        for (const char of word) {
            index += Math.floor(Math.random() * 2);
            index += char.charCodeAt(0);
            index = index % 2;
        }
        line += index;
    });
    switch (line) {
        case 6:
            present.push(0);
            future.push(1);
            changing = true;
            document.querySelector(`#line${counter}`).textContent = '——×—— \u2001 Old Yin';
            break;
        case 7:
            present.push(1);
            future.push(1);
            document.querySelector(`#line${counter}`).textContent = '—————  \u2001  Young Yang';
            break;
        case 8:
            present.push(0);
            future.push(0);
            document.querySelector(`#line${counter}`).textContent = '——\u2000——  \u2001  Young Yin';
            break;
        case 9:
            present.push(1);
            future.push(0);
            changing = true;
            document.querySelector(`#line${counter}`).textContent = '——ϴ——  \u2001  Old Yang';
            break;
    }
    input.value = '';
    input.focus();
    error.textContent = '';
    if (counter === 6) {
        addInterpretation();
    }
}
function addInterpretation() {
    if (changing) {
        const presentHead = document.createElement('h2');
        presentHead.textContent = 'Present Hexagram';
        result.appendChild(presentHead);
        const presentInterp = document.querySelector(`#x${kingWen(present)}`).cloneNode(true);
        presentInterp.style.display = 'block';
        result.appendChild(presentInterp);
        const futureHead = document.createElement('h2');
        futureHead.textContent = 'Future Hexagram';
        result.appendChild(futureHead);
        const futureInterp = document.querySelector(`#x${kingWen(future)}`).cloneNode(true);
        futureInterp.style.display = 'block';
        result.appendChild(futureInterp);
    }
    else {
        const presentHead = document.createElement('h2');
        presentHead.textContent = 'Hexagram';
        result.appendChild(presentHead);
        const presentInterp = document.querySelector(`#x${kingWen(present)}`).cloneNode(true);
        presentInterp.style.display = 'block';
        result.appendChild(presentInterp);
    }
}
function kingWen(hex) {
    switch (hex.toString()) {
        case "1,1,1,1,1,1":
            return 1;
            break;
        case "0,0,0,0,0,0":
            return 2;
            break;
        case "0,1,0,0,0,1":
            return 3;
            break;
        case "1,0,0,0,1,0":
            return 4;
            break;
        case "0,1,0,1,1,1":
            return 5;
            break;
        case "1,1,1,0,1,0":
            return 6;
            break;
        case "0,0,0,0,1,0":
            return 7;
            break;
        case "0,1,0,0,0,0":
            return 8;
            break;
        case "1,1,0,1,1,1":
            return 9;
            break;
        case "1,1,1,0,1,1":
            return 10;
            break;
        case "0,0,0,1,1,1":
            return 11;
            break;
        case "1,1,1,0,0,0":
            return 12;
            break;
        case "1,1,1,1,0,1":
            return 13;
            break;
        case "1,0,1,1,1,1":
            return 14;
            break;
        case "0,0,0,1,0,0":
            return 15;
            break;
        case "0,0,1,0,0,0":
            return 16;
            break;
        case "0,1,1,0,0,1":
            return 17;
            break;
        case "1,0,0,1,1,0":
            return 18;
            break;
        case "0,0,0,0,1,1":
            return 19;
            break;
        case "1,1,0,0,0,0":
            return 20;
            break;
        case "1,0,1,0,0,1":
            return 21;
            break;
        case "1,0,0,1,0,1":
            return 22;
            break;
        case "1,0,0,0,0,0":
            return 23;
            break;
        case "0,0,0,0,0,1":
            return 24;
            break;
        case "1,1,1,0,0,1":
            return 25;
            break;
        case "1,0,0,1,1,1":
            return 26;
            break;
        case "1,0,0,0,0,1":
            return 27;
            break;
        case "0,1,1,1,1,0":
            return 28;
            break;
        case "0,1,0,0,1,0":
            return 29;
            break;
        case "1,0,1,1,0,1":
            return 30;
            break;
        case "0,1,1,1,0,0":
            return 31;
            break;
        case "0,0,1,1,1,0":
            return 32;
            break;
        case "1,1,1,1,0,0":
            return 33;
            break;
        case "0,0,1,1,1,1":
            return 34;
            break;
        case "1,0,1,0,0,0":
            return 35;
            break;
        case "0,0,0,1,0,1":
            return 36;
            break;
        case "1,1,0,1,0,1":
            return 37;
            break;
        case "1,0,1,0,1,1":
            return 38;
            break;
        case "0,1,0,1,0,0":
            return 39;
            break;
        case "0,0,1,0,1,0":
            return 40;
            break;
        case "1,0,0,0,1,1":
            return 41;
            break;
        case "1,1,0,0,0,1":
            return 42;
            break;
        case "0,1,1,1,1,1":
            return 43;
            break;
        case "1,1,1,1,1,0":
            return 44;
            break;
        case "0,1,1,0,0,0":
            return 45;
            break;
        case "0,0,0,1,1,0":
            return 46;
            break;
        case "0,1,1,0,1,0":
            return 47;
            break;
        case "0,1,0,1,1,0":
            return 48;
            break;
        case "0,1,1,1,0,1":
            return 49;
            break;
        case "1,0,1,1,1,0":
            return 50;
            break;
        case "0,0,1,0,0,1":
            return 51;
            break;
        case "1,0,0,1,0,0":
            return 52;
            break;
        case "1,1,0,1,0,0":
            return 53;
            break;
        case "0,0,1,0,1,1":
            return 54;
            break;
        case "0,0,1,1,0,1":
            return 55;
            break;
        case "1,0,1,1,0,0":
            return 56;
            break;
        case "1,1,0,1,1,0":
            return 57;
            break;
        case "0,1,1,0,1,1":
            return 58;
            break;
        case "1,1,0,0,1,0":
            return 59;
            break;
        case "0,1,0,0,1,1":
            return 60;
            break;
        case "1,1,0,0,1,1":
            return 61;
            break;
        case "0,0,1,1,0,0":
            return 62;
            break;
        case "0,1,0,1,0,1":
            return 63;
            break;
        case "1,0,1,0,1,0":
            return 64;
            break;
        default:
            throw new Error('not valid hexagram: ' + hex);
            console.log(`not valid hexagram: ${hex}`);
            return 0;
    }
}
