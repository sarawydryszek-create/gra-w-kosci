let punktyMax;
let punkty = [];
let punktyRundy;
let aktualnyGracz;
let czyMoznaGrac;
const obrazki = ['kosc-1.png', 'kosc-2.png', 'kosc-3.png', 'kosc-4.png', 'kosc-5.png', 'kosc-6.png']

function nowaGra() {
    czyMoznaGrac = false
    aktualnyGracz = 0;
    document.querySelector('.kosc').style.display = 'none';
    punkty = [0, 0];
    punktyRundy = 0;
    document.getElementById('wynik-0').textContent = '0';
    document.getElementById('wynik-1').textContent = '0';
    document.getElementById('aktualne-punkty-0').textContent = '0';
    document.getElementById('aktualne-punkty-1').textContent = '0';

    document.getElementById('nazwa-0').textContent = 'Gracz 1';
    document.getElementById('nazwa-1').textContent = 'Gracz 2';

    document.querySelector('.gracz-0-panel').classList.remove('zwyciestwo')
    document.querySelector('.gracz-1-panel').classList.remove('zwyciestwo')

    document.querySelector('.gracz-0-panel').classList.remove('aktywny')
    document.querySelector('.gracz-1-panel').classList.remove('aktywny')

    document.querySelector('.gracz-0-panel').classList.add('aktywny')

     document.querySelector('.punkty-max').style.display = 'block';
     punktyMax=document.getElementById('wartosc').value;
     if (punktyMax != 0) {
        czyMoznaGrac = true
     }
}

function nastepnyGracz() {
    aktualnyGracz == 0 ? aktualnyGracz = 1 : aktualnyGracz = 0;
    punktyRundy = 0;

    document.getElementById('aktualne-punkty-0').textContent = '0';
    document.getElementById('aktualne-punkty-1').textContent = '0';

    document.querySelector('.gracz-0-panel').classList.toggle('aktywny')
    document.querySelector('.gracz-1-panel').classList.toggle('aktywny')
}

document.querySelector('.btn-rzuc').addEventListener('click', function () {
    if (czyMoznaGrac) {
        document.querySelector('.punkty-max').style.display = 'none';
        punktyMax = document.getElementById('wartosc').value
        const liczbaOczek = Math.floor(Math.random() * 6) + 1
        const koscObrazek = document.querySelector('.kosc');
        koscObrazek.src = 'assety/' + obrazki[liczbaOczek - 1]
        document.querySelector('.kosc').style.display = 'block';
        if (liczbaOczek != 1) {
            punktyRundy += liczbaOczek
            document.querySelector('#aktualne-punkty-' + aktualnyGracz).textContent = punktyRundy
        } else {
            nastepnyGracz();
        }
    }
})


document.querySelector('.btn-zatrzymaj').addEventListener("click", function () {
    if (!czyMoznaGrac) {
        return;
    }

    punkty[aktualnyGracz] += punktyRundy;

    document.querySelector('#wynik-' + aktualnyGracz).textContent = punkty[aktualnyGracz]

    if(punkty[aktualnyGracz] >= punktyMax) {
        czyMoznaGrac = false;
        document.querySelector('.kosc').style.display = 'none';
        document.querySelector('#nazwa-' + aktualnyGracz).textContent = 'Zwyciestwo!💥';
        document.querySelector('.gracz-' + aktualnyGracz + '-panel').classList.add('zwyciestwo');
    } else {
    nastepnyGracz()
    }
})

document.querySelector(".btn-nowa-gra").addEventListener('click' , function(){
    nowaGra()
})

nowaGra();