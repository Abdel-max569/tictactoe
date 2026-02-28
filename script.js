let btn1 = document.querySelector('.btn1');
let btn2 = document.querySelector('.btn2');
let btn3 = document.querySelector('.btn3');
let btn4 = document.querySelector('.btn4');
let btn5 = document.querySelector('.btn5');
let btn6 = document.querySelector('.btn6');
let btn7 = document.querySelector('.btn7');
let btn8 = document.querySelector('.btn8');
let btn9 = document.querySelector('.btn9');
let resultat = document.querySelector('.resultat');
let joueur = document.querySelector('.joueur');


let allBttn = document.querySelectorAll('.btn');
// console.log(joueur);


let jeux = [
    -1, -1, -1,
    -1, -1, -1,
    -1, -1, -1
];


let tour = 1;

let user1 = {
    numeroTour: 0,
    reconnaissance: `<i class="fa-solid fa-xmark">`
};
let user2 = {
    numeroTour: 0,
    reconnaissance: `<i class="fa-regular fa-circle"></i>`
};

joueur.textContent = "X";

function checkerBouton(id) {
    if (tour !== -1) {
        let btn = document.querySelector(`.btn${id}`);
        if (btn.classList.contains("checked")) {
            return;
        }
        if (tour % 2 === 1) {
            btn.innerHTML = user1.reconnaissance;
            user1.numeroTour++;
            jeux[id - 1] = "x"

            joueur.textContent = "0";


        } else {
            btn.innerHTML = user2.reconnaissance;
            user2.numeroTour++;
            jeux[id - 1] = "0"

            joueur.textContent = "X";

        }


        btn.className += " checked";
        btn.style.pointerEvents = "none";
        tour++;
        let isSucces = verifierSucces();
        if (!isSucces) {
            verifierFin();
        }


    }



}

function desactiverHoverBtn() {
    allBttn.forEach(btn => {
        btn.style.pointerEvents = "none";
    })
}

function activerHoverBtn() {
    allBttn.forEach(btn => {
        btn.style.pointerEvents = "auto";
    })
}

///-------------------------------------

function verifierSucces() {
    const combos = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Horizontales
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Verticales
        [0, 4, 8], [2, 4, 6]             // Diagonales
    ];

    for (let combo of combos) {
        let [a, b, c] = combo;

        if (jeux[a] !== -1 && jeux[a] === jeux[b] && jeux[a] === jeux[c]) {

            document.querySelector(`.btn${a + 1}`).classList.add('winner');
            document.querySelector(`.btn${b + 1}`).classList.add('winner');
            document.querySelector(`.btn${c + 1}`).classList.add('winner');

            resultat.textContent = "Le joueur " + jeux[a] + " a gagné !"
            tour = -1;
            desactiverHoverBtn();
            return true;
        }
    }
}

function verifierFin() {

    if (!jeux.includes(-1)) {
        resultat.textContent = "Match null !";
    } 
}



function recommencer() {
    activerHoverBtn();
    jeux = [
        -1, -1, -1,
        -1, -1, -1,
        -1, -1, -1
    ];

    for (let i = 1; i <= 9; i++) {
        let btn = document.querySelector(`.btn${i}`);
        btn.innerHTML = "";
        btn.className = `btn${i}`;
    }

    user1.numeroTour = 0;
    user2.numeroTour = 0;

    tour = 1;
    resultat.textContent = "";
    joueur.textContent = "X";
}


