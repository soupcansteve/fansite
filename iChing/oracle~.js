input = document.querySelectorAll("input");
submit = document.querySelector("button");

const hexagram = [];
const bothHex = [];
function determineHex() {
    for (const triple in input) {
        words = triple.value;
        words.split(' ');
        const coinSum = 0;
        for (const word in words) {
            let running = 0;
            for (const index in word) {
                running += word.charCodeAt(index);
            }
            coinSum += running % 2 + 2;
        }
        hexagram.push(coinSum);
    }
}

function printHex() {
    document.querySelector(".reading").textContent = "Your Reading:";
    document.querySelector("main").append(readingHead);
    document.querySelector("h2").append(document.createElement("p"));
    for (let i=0; i<6; i++) {
        switch (hexagram[i]) {
        case 9:
            document.querySelector(`.${i+1}`).textContent = "—ϴ—";
            break;
        case 6:
            document.querySelector(`.${i+1}`).textContent = "—×—";
            break;
        case 8:
            document.querySelector(`.${i+1}`).textContent = "— —";
            break;
        case 7:
            document.querySelector(`.${i+1}`).textContent = "———";
            break;
        }
    }
}

function presentFuture() {
    present = hexagram.map(num => num%2);
    future = hexagram.map((num) => {
        switch (num) {
        case 6:
            return 1;
            break;
        case 7:
            return 1;
            break;
        case 8:
            return 0;
            break;
        case 9:
            return 0;
            break;
        default:
            return Math.floor(Math.random()*2);
        }
    });
    return [present, future];
}

function kingWen(hex) {
    switch (hex) {
        case [1,1,1,1,1,1]:
            return 1;
            break;
        case [0,0,0,0,0,0]:
            return 2;
            break;
        case [0,1,0,0,0,1]:
            return 3;
            break;
        case [1,0,0,0,1,0]:
            return 4;
            break;
        case [0,1,0,1,1,1]:
            return 5;
            break;
        case [1,1,1,0,1,0]:
            return 6;
            break;
        case [0,0,0,0,1,0]:
            return 7;
            break;
        case [0,1,0,0,0,0]:
            return 8;
            break;
        case [1,1,0,1,1,1]:
            return 9;
            break;
        case [1,1,1,0,1,1]:
            return 10;
            break;
        case [0,0,0,1,1,1]:
            return 11;
            break;
        case [1,1,1,0,0,0]:
            return 12;
            break;
        case [1,1,1,1,0,1]:
            return 13;
            break;
        case [1,0,1,1,1,1]:
            return 14;
            break;
        case [0,0,0,1,0,0]:
            return 15;
            break;
        case [0,0,1,0,0,0]:
            return 16;
            break;
        case [0,1,1,0,0,1]:
            return 17;
            break;
        case [1,0,0,1,1,0]:
            return 18;
            break;
        case [0,0,0,0,1,1]:
            return 19;
            break;
        case [1,1,0,0,0,0]:
            return 20;
            break;
        case [1,0,1,0,0,1]:
            return 21;
            break;
        case [1,0,0,1,0,1]:
            return 22;
            break;
        case [1,0,0,0,0,0]:
            return 23;
            break;
        case [0,0,0,0,0,1]:
            return 24;
            break;
        case [1,1,1,0,0,1]:
            return 25;
            break;
        case [1,0,0,1,1,1]:
            return 26;
            break;
        case [1,0,0,0,0,1]:
            return 27;
            break;
        case [0,1,1,1,1,0]:
            return 28;
            break;
        case [0,1,0,0,1,0]:
            return 29;
            break;
        case [1,0,1,1,0,1]:
            return 30;
            break;
        case [0,1,1,1,0,0]:
            return 31;
            break;
        case [0,0,1,1,1,0]:
            return 32;
            break;
        case [1,1,1,1,0,0]:
            return 33;
            break;
        case [0,0,1,1,1,1]:
            return 34;
            break;
        case [1,0,1,0,0,0]:
            return 35;
            break;
        case [0,0,0,1,0,1]:
            return 36;
            break;
        case [1,1,0,1,0,1]:
            return 37;
            break;
        case [1,0,1,0,1,1]:
            return 38;
            break;
        case [0,1,0,1,0,0]:
            return 39;
            break;
        case [0,0,1,0,1,0]:
            return 40;
            break;
        case [1,0,0,0,1,1]:
            return 41;
            break;
        case [1,1,0,0,0,1]:
            return 42;
            break;
        case [0,1,1,1,1,1]:
            return 43;
            break;
        case [1,1,1,1,1,0]:
            return 44;
            break;
        case [0,1,1,0,0,0]:
            return 45;
            break;
        case [0,0,0,1,1,0]:
            return 46;
            break;
        case [0,1,1,0,1,0]:
            return 47;
            break;
        case [0,1,0,1,1,0]:
            return 48;
            break;
        case [0,1,1,1,0,1]:
            return 49;
            break;
        case [1,0,1,1,1,0]:
            return 50;
            break;
        case [0,0,1,0,0,1]:
            return 51;
            break;
        case [1,0,0,1,0,0]:
            return 52;
            break;
        case [1,1,0,1,0,0]:
            return 53;
            break;
        case [0,0,1,0,1,1]:
            return 54;
            break;
        case [0,0,1,1,0,1]:
            return 55;
            break;
        case [1,0,1,1,0,0]:
            return 56;
            break;
        case [1,1,0,1,1,0]:
            return 57;
            break;
        case [0,1,1,0,1,1]:
            return 58;
            break;
        case [1,1,0,0,1,0]:
            return 59;
            break;
        case [0,1,0,0,1,1]:
            return 60;
            break;
        case [1,1,0,0,1,1]:
            return 61;
            break;
        case [0,0,1,1,0,0]:
            return 62;
            break;
        case [0,1,0,1,0,1]:
            return 63;
            break;
        case [1,0,1,0,1,0]:
            return 64;
            break;
        default:
            console.log(`not valid hexagram: ${hex}`);
            return null;
    }
}
