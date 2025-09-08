// Oppgave 1

// A

const tall = [12, 5, 8, 130, 44, 8, 5, 130]
for (let i = 0; i < tall.length; i++) {
    console.log(tall[i]);
}

// B

let baklengsTall = tall.reverse()
for (let i = 0; i < baklengsTall.length; i++) {
    console.log(baklengsTall[i]);
}

// C

let indexListe = tall.map((x,i)=>`${x}:${i}`)
console.log(indexListe);

// D

let sum = tall.reduce((a,b) => a+b)
console.log(`${sum}, ${sum/tall.length}`);


// Oppgave 2

// A

function minVerdi(list) {
    for (let i = 0; i < list.length; i++) {
        for (let j = 0; j < list.length; j++) {
            if (list[j] > list[j+1]) {
                let temp = list[j+1]
                list[j+1] = list[j]
                list[j] = temp
            }
        }
    }
    return list[0]
}

console.log(minVerdi(tall));

function maxVerdi(list) {
    for (let i = 0; i < list.length; i++) {
        for (let j = 0; j < list.length; j++) {
            if (list[j] < list[j+1]) {
                let temp = list[j+1]
                list[j+1] = list[j]
                list[j] = temp
            }
        }
    }
    return list[0]   
}
console.log(maxVerdi(tall));

// B

function kvadrat(list) {
    let nyList = []
    for (let i = 0; i < list.length; i++) {
        nyList.push(list[i]**2)
    }
    return nyList
}
console.log(kvadrat(tall));

// C

function partall(list) {
    let nyList = []
    for (let i = 0; i < list.length; i++) {
        if (list[i] % 2 == 0) {
            nyList.push(list[i])
        }
    }
    return nyList
}

console.log(partall(tall));

// D

document.getElementById("submit").addEventListener("click", function() {
    let malValReal = Number(document.getElementById("malVal").value);

    console.log(tall.indexOf(malValReal));
})

// E

function duplikat(list) {
    let nyList = []
    for (let i = 0; i < list.length; i++) {
        if (list.indexOf(list[i]) == i) {
            nyList.push(list[i])
        }
    }
    return nyList
}
console.log(duplikat(tall));