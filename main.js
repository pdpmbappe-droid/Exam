// Examen JavaScript Amaliy savollar 

// 1-savol Arifmetik operatorla

//  5 sonini 2 ga bo'ling va qoldig`ini alertga chiqaring!

// разделить 5 на 2 и вывести остаток в алерт (использовать оператор %)

// javob:Pasdan yozib keting kodini

let a = 5
let javob = a % 2
alert(javob);




// 2-savol  Math metodlari

// 1 dan 10 gacha bo'lgan random son yasang va alertga chiqaring

// сделать рандомное число от 1 до 10 и вывести в алерт

// Javob:Pasdan yozib keting kodini

let random = Math.random()
let result = Math.floor(random * 10)
alert(result);


// 3-savol Math metodlari

// 12.510 sonini butun songa aylantiring! 

// сделать число 12.510 целым

// ответ должен выйти 12

// javob: 12 chiqishi kerak!

let savol4 = 12.510
let savol44 = Math.floor(savol4)
console.log(savol44);




// 4-savol function

// "MARS IT SCHOOL" sozini nechta harfdan iboratligini funksiya orqali topib va alertga chiqaring!.

// с помощью функции найти сколько букв в слове "MARS IT SCHOOL" и вывести в алерт

// Javob:Kodini yozib bering 
function soztopish(nom) {
    alert(nom.length);
}
soztopish(
    "marce it school"
)




// 5-savol for loop

// "MARS IT SCHOOL" sozini javascript funksiyasi orqali 10 marta console.log ga chiqaring!

// С помощью функции вывести в консоль 10 раз слово "MARS IT SCHOOL"

// Javob:Kodini yozib bering

// function soztopish2(nom) {
//     console.log(nom);
// }
// soztopish2("marce it school")

function printMars() {
    for (let i = 1; i <= 10; i++) {
        console.log("MARS IT SCHOOL");
    }
}

printMars();



// 6-savol Array methods

// let harflar = ["a" , "b" , "d" , "e" , "f" , "g" , "h" , "i" , "j" , "k" , "l" , "m" , "n" , "o" , "p" , "q" , "r" , "s" , "t",  "u" , "v" , "x" , "y" , "z" ]

// Shu arraydan foydalangan holda console.log ga o'zingizni ismigizni chiqaring

// С помощью этого массива вывести в консоль свое имя

// Javob:Kodini yozib bering

let harflar = ["a", "a", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "x", "y", "z"]
let ismimalfavit = []

    let harflar2 = harflar[0] = harflar[harflar.length - 7] //s
    let harflar3 = harflar[0] = harflar[harflar.length - 18] //h
    let harflar4 = harflar[0] = harflar[harflar.length - 11]  //o
    let harflar5 = harflar[0] = harflar[harflar.length - 3] //x
    let harflar6 = harflar[0] = harflar[harflar.length - 16] //j
    let harflar7 = harflar[0] = harflar[harflar.length - 23] //a
    let harflar8 = harflar[0] = harflar[harflar.length - 3] //x
    let harflar9 = harflar[0] = harflar[harflar.length - 11] //o
    let harflar10 = harflar[0] = harflar[harflar.length - 12] //n
    console.log(harflar2 + harflar3 + harflar4 + harflar5 + harflar6 + harflar7 + harflar8 + harflar9 + harflar10);
    




// 7-savol if else

// Promtdan yosh kiriting agar yoshi 18 yoshdan katta bo'lsa console da Siz balag'ot yoshiga yetgansiz , aks holda  siz balog'at yoshiga yetmagansiz  // agar yoshi 18 yoshga teng bolsa  balog'at yoshi muborak deb console da chiqarish kerak

// Работа с if else, проверка возраста больше 18 лет, меньше 18 лет или равен 18 годам

// Javob:Kodini yozib bering

let yosh = prompt("yoshingizni kiriting")
if (yosh < 18) {
    console.log("siz balog'at yoshiga kirmagansiz");
}
else if (yosh = 18) {
    console.log("balog'at yoshi muborak bo'lasin");
}
else {
    console.log("siz balog'at yoshiga yettingiz");
}



// 8-savol String metodlari vs Array metodlari

// Promtdan ismigizni kiriting va console.log da ismigizni teskarisini chiqaring

// Ввести в промпт свое имя и вывести в консоль его наоборот

// Javob:Kodini yozib bering




// 9-savol DOM

// Promtdan ismigizni kiriting va yoshingizni kiriting va uni style berilgan holda DOM ga chiqaring


// Javob:Kodini yozib bering
let isimyosh2 = document.getElementsByClassName('.isimyosh')
console.log(isimyosh2);







// 10-savol Array metodlari

// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// shu arraydagi juft sonlarni console ga chiqaring

// найти и вывести четные массивы в консоль, с помощью методов


// Javob :Kodini yozib bering
let juftlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let juftlar2 = [];

for (let index = 0; index < juftlar.length; index++) {
    if (juftlar[index] % 2 == 0) {
        juftlar2.push(juftlar[index])
    }
}

console.log(juftlar);
console.log(juftlar2);
