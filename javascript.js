// let massiv = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// massiv.push(Asilbek);
// console.log(massiv);



// let sonlar = [2026, 18, 20, 43, 999, 500];
// sonlar.sort((a, b) => a - b);
// console.log(sonlar);


// sonlar.sort((a, b) => b - a);
// console.log(sonlar);



// let studentlar = [
//     { id: 1, name: "Shoxjahon"},
//     { id: 2, name: "Asilbek"},
//     { id: 3, name: "Shoxrux"},
//     { id: 4, name: "Rashidbek"},
//     { id: 5, name: "Shavkat"},
//     { id: 6, name: "Sobirjon"},
// ]

// console.log(studentlar);

// studentlar.reverse();
// console.log(studentlar);




// let maxsulotlar = ["olma", "anor", "behi", "shaftoli", "gilos", "nok"];

// maxsulotlar.splice(4, 1, "XXXXXX", "YYYYYY");

// console.log(maxsulotlar);


// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// sonlar.fill("Shoxjahon");
// console.log(sonlar);

// sonlar.fill("Asilbek", 3);
// console.log(sonlar);

// sonlar.fill("Shoxjahon", 2, 7);
// console.log(sonlar);


// let maxsulotlar = [
//     {
//         id: 1,
//         nomi: "Smartfon",
//         narx: 9000000,
//         kafolat: "1 yil",
//     },
//     {
//         id: 2,
//         nomi: "Planshet",
//         narx: 5000000,
//         kafolat: "6 oy",
//     },
//     {
//         id: 3,
//         nomi: "Kompyuter",
//         narx: 15000000,
//         kafolat: "2 yil",
//     },
//     {
//         id: 4,
//         nomi: "Avtomobil",
//         narx: 20000000,
//         kafolat: "3 yil",
//     },
// ]

// maxsulotlar.map((har_biri) => {
//     return console.log(har_biri.nomi);
    
// })



// let sonlar = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let yangi_sonlar = sonlar.map((har_biri) => {
//     return har_biri * 2;
// }) 





    

// let sonlar = [28, 79, 16, 777, 2015, 36, 44, 9987, 54];

// let natija = sonlar.find((x) => {
//     return x > 100;
// })

// console.log(natija);





// let sonlar = [28, 79, 16, 777, 2015, 36, 44, 9987, 54];

// let natija = sonlar.findIndex((x) => {
//     return x > 100;
// })

// console.log(natija);





// let sonlar = [28, 79, 16, 777, 2015, 36, 44, 9987, 54];

// let natija = sonlar.findLast((x) => {
//     return x > 100;
// })

// console.log(natija);







const tranzkatsiyalar = [
    {id: 1, summa: 100, turi: "chiqim"},
    {id: 2, summa: 500, turi: "kirim"},
    {id: 3, summa: 200, turi: "chiqim"},
    {id: 4, summa: 50, turi: "chiqim"},
    {id: 5, summa: 1000, turi: "kirim"},
];

let natija = tranzkatsiyalar.findLast((tranzkatsiya) => {
    return tranzkatsiya.turi === "chiqim" && tranzkatsiya.summa > 75;
})

console.log(natija);