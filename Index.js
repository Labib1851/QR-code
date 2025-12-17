// var createCounter = function(n) {

//     return function() {
//          return n++;

//     };
// };
// const counter = createCounter(10);

// console.log(counter(10));
// console.log(counter(12));
// console.log(counter(13));


// var createCounter = function(n) {

//     return function() {
//          return  n++;

//     };
// };
// const counter = createCounter(10)

// console.log(counter(10));
// console.log(counter(12));
// console.log(counter(13));



// const a = [5,6,7,8,9]

// function add(b,...y){
//     console.log(b)
//     // console.log(a)
// }

// add(3,4,5,6,7);

// const obj1 ={}
// const obj2 ={
//     name: 'BNP '
// }
// const obj3 = {
//     name: 'NCP'
// }

// obj1[obj2] = {
//     name: 'IAB'
// }

// obj1[obj3] = {
//     name: 'BJI'
// }

// console.log(obj1[obj2]);

// function sum(a,b){
//     if(a && b) return a+b;
//     return function (b){
//         return a+b;
//     }
// }

// console.log(sum(8,9));
// console.log(sum(8)(9));

// const amaunt = 500;
// const perDayCost = 75;
// const totalCost = Math.floor(amaunt / perDayCost);

// console.log(totalCost);
// const returnnn = amaunt %  perDayCost;
// console.log(returnnn)


// const riceKg = 480;
// const perdayCostRise = 4;

// const totalDayRunning = Math.floor(riceKg / perdayCostRise);
// console.log(totalDayRunning);

// const totalMonth = totalDayRunning / 30; 
// console.log(totalMonth);

// let myAmaunt = 500;
// myAmaunt = 0;
// console.log(myAmaunt)

//  const davPrice = 120;
//  const narikelPrice = 120;
//  const productHeighPrice = (narikelPrice != davPrice);
//  console.log(productHeighPrice);

//  const riseWigth = 50;
//  if(riseWigth>100){
//     console.log('Ami bike diye gulthe jabo,becouse ami kaj korbo na')
//  }
//  else{
//     console.log('duuuuur r ballagen ei sob jala jonto na...!!!')
//  }


//  const examNum = 80
//  if(examNum<10){
//     console.log("tumake gari kene dawa hobe")
//  } else {
//     console.log('tumi gari paba na')
//  }

// const tmepa = 30;
// if(tmepa < -55) {
//     console.log('conditionar laga bangla')
// } else{
//     console.log('hoise ekhon kheta muri diye guma')
// }

// const mathNum = 80;
// const engNum = 85;
// if(mathNum < 0 || engNum < 33){
//     console.log('hore alom er sathe biye')
// }else{
//     console.log('jayed khan er loge biye')
// }

//  const shirtPrice = 1000;
//  const kopon = true;
//  if(shirtPrice < 3000 && kopon){
//     console.log('Tmi discount pabe 20 persent')
//  }else{
//     console.log('tmi pabe na')
//  }

// const price =  Number(prompt('Enter the price: ' ))
// const price = Number(prompt("Enter the price:"));
// if(price >= 1000){
//     const dis = price/100 * 10;
//     const  disPrice = price - dis;
//     console.log(disPrice)

// }else if(price>=500){
//     const dis2 = price/100 * 5;
//     const disPrice2 = price - dis2;
//     console.log(disPrice2)
// }else{
//     console.log('Fokinni sala dur ho dukan theke,, amr bal o dibo na discount toke. get out')
// }


// const price = 700

// if(price >= 1000){
//     const discount = price * 0.10;
//     const finalPrice = price - discount;
//     console.log("Final Price:", finalPrice);
// } else if(price >= 500){
//     const discount = price * 0.05;
//     const finalPrice = price - discount;
//     console.log("Final Price:", finalPrice);
// } else{
//     console.log("Sorry! No discount available.");
// }

// const sinMovie = 300;
// const propkonKhawa = 40;
// if(sinMovie < 40) {
//     console.log('ami siname dekthe jabo')
//      if(propkonKhawa <= 50){
//         console.log('Ami propkon khabo')
//      }else{
//         console.log('ami khaite parbo na becos teha nai ')
//      }
// }else{
//     console.log('ami jabo na sinmea dekthe')
// }

// Type of array 

// const  num = [23,3,4,56,7,7,8,8,5,43,];
// num [5]=  10000
// console.log(num)
// array change
// const books = ["javsa", "python", "phisics", "chmeistry",  "DataStacture"]
// books [3] = 'Digital Electronics';
// console.log(books)

// array push
// const topBanglaKankirPula = ['hero alom', 'jayed khan ', 'arkoof', 'dfuiy f', ' ddfu fj']

// topBanglaKankirPula.push('kulbamuna kf');
// console.log(knpeople);

// array prop
//  const topBanglaKankirPula = ['hero alom', 'jayed khan ', 'arkoof', 'dfuiy f', ' ddfu fj']
// topBanglaKankirPula.shift();
// console.log(topBanglaKankirPula);

//  const topBanglaKankirPula = ['hero alom', 'jayed khan ', 'arkoof', 'dfuiy f', ' ddfu fj']
// topBanglaKankirPula.unshift('viral man');
// console.log(topBanglaKankirPula);


// for loop

// const num = ['head phone', 'sound box', 'mobile', 'book', 'many bg'];
// const num2 = ['pen','khata','noodpad' ];
// console.log(...num, ...num2)
// for (const nul of num ){
//     console.log(nul)
// }



// const  num = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]; 
// let i = 0;
// let sum = 0;

// while(i < num.length){  // <= না ❌ , শুধু < ব্যবহার করো
//     sum = sum + num[i]; // array এর মান যোগ করবো
//     i++;                // index বাড়বে
// }

// console.log("Total Sum:", sum);


// const price = [20,30,34,10,22];
// let i = 0;
// let sum = 0;
// while(i<price.length){
//     sum = sum + price[i];
//     i++;
// }
// console.log('total price:', sum)

// let num = 20;
// let sum = 0;
// while(num<=40){
//     console.log(num);
//     sum = sum + num;
//     num++;
// }
// console.log('total:', sum)

// for loop

// for(let i = 150; i<170; i++){
//     console.log(i)
// }
// const arool = [11,12,13,14,15,16,17,18];
// let sum = 0;
// for(let i = 0; i < arool.length;  i++){
//     sum = sum + arool[i]
// }
// console.log('total sum:', sum)


// let i = 1;
// while(i <11){
//     if (i % 2 === 0){
//         console.log(i)
//     }
//     i++;
// }

// let sum = 0;
// for(let i = 1; i <=50; i++){
//      console.log(i)
//     if(i % 3 == 0 && i % 4 == 0){
//         console.log(i);
//         sum = sum + i

//     }
// }
// console.log('sum',sum)

// brack loop

// for(let num = 0; num<20; num++){
//     console.log(num);
//      if(num >= 119){
//         break;
//      }
// }

// for (let num = 91; num < 120; num++){
//     console.log(num)
//     if(num % 10 == 0){
//         break;
//     }
// }

// for(let num = 0; num<20;num++){

//     if(num == 10){
//         continue;
//     }
//     console.log(num)
// }


// object 

// const details = {
//     name: "haramjada",
//     num: 99,
//     kaj: "bodmaysh",
//     nation: "desi",
//     point: 4.45,
//     quality: true,

// }

// // console.log(details.num)
// // console.log(details.point)

// details["num"] = 999;
// details["point"] = 2.45;

// console.log('update number:',details['num']);
// console.log('update point:',details['point']);
// console.log(details);

// const ProLanguage = {
//     name: ['jaba', 'jaba script', 'python', 'Php'],
//     MernStack:{
//         Flaat: 'MongoDB',
//         E: 'Expres.js',
//         R: 'React.js',
//         N: 'Node.js',
//         fontend: {
//             H: 'HTML',
//             C: 'CSS'
//         }
//     }
// }

// console.log(ProLanguage.MernStack.fontend.C);
// console.log(ProLanguage.name[3])

// const samso = {
//     name: 'samso47',
//     color: 'Black',
//     price: 400440,
//     display: 'omlate',
//     others: ['motherbord', 'camara', 'exp']
// };
// const samsosss = Object.keys(samso)
// console.log(samsosss);


// const samso = {
//     name: 'samso47',
//     color: 'Black',
//     price: 400440,
//     display: 'omlate',
//     others: ['motherbord', 'camara', 'exp']
// };
// const values = Object.values(samso)
// console.log(values)

// includes
// const samso = {
//     name: 'samso47',
//     color: 'Black',
//     price: 400440,
//     display: 'omlate',
//     others: ['motherbord', 'camara', 'exp']
// };
// const values = Object.keys(samso);
// const finuuu =  values.includes("display")
// console.log(finuuu)

// const dataCom = {
//     Name: 'MackBook',
//     Price: 120000,
//     Color: 'Black',

// }

// for(const key in dataCom ){
//     const value = dataCom[key];
//     console.log(value)
// }

// const books = {
//     book1:'kdifie',
//     book2: 'siggal',
//     book3: 'ikerio',
//     book4: 'bangla'
// }

// const value = Object.values(books);
// console.log(value)

// const suminn ={
//     num1: 10,
//     num2: 20,
//     num3: 30,
//     num4: 40
// }

// const value = Object.values(suminn);
// let i = 0;
// let sum = 0;
// while(i<value.length){
//     sum = sum + value[i];
//     i++;
//     console.log(sum)
// }

// const suminn ={
//    name: 'messi',
//    country: 'arjentiner',
//    age: 45,
//    cup: 1
// }

// for(const key in suminn){
//      console.log(suminn[key])

// }

// function number (b){
//     const sum =  b + 2;
//       console.log(sum)
// };

// number(10)

//  const banana = 20;
//  const pera = 20;
//  const tshirt = 500;
//  const pant = 1000;
//  function total (fort2,outfit){

//      return fort2 + outfit;
//  }

//  const fort2 = total(banana,pera);
//  const outfit = total(tshirt,pant);
//  const final = total(fort2,outfit)

//  console.log(final)




// let x = 5
// const  y = x--;
// console.log(`x: ${y}`)



// var createCounter = function (init) { 
//     let currentCount = init; 
//     return { 
//         incrmeent: () => ++currentCount,
//          decrmeent: () => --currentCount, 
//          reset: () => (currentCount = init), 
//         } };


// function sum(num1=0 , num2=0){
//     const result = num1 + num2;
//     console.log(result)
// }

// sum(10)

 
// const sum = (a,b) => a + b;
// console.log(sum(39498,89478))
 

// const valuadd = [23,45,2323,128,98978,465, 5,1299,8979]

// console.log(Math.max(...valuadd))

// const obj = {
//     name: 'tango Box',
//     price: 1200,
//     rett: 4.6,
//     name2: 'hocomax',
//     more: ['headphone','mackbook','hp','dell']
// }

// const {name,price,rett,name2,more} = obj;
// console.log(more)

// const valu = ['headphone','mackbook','hp','dell']

// const [gayok,saiko,maiko,dell] = valu;
// console.log( dell)

// const obj = {
//     name: 'tango Box',
//     price: 1200,
//     rett: 4.6,
//     name2: 'hocomax',
//     more: ['headphone','mackbook','hp','dell']
// }

// for(let key in obj){
//     console.log( `key: ${key} ; value: ${obj[key]}`)
// }

// for(let [key,value] of Object.entries(obj)){
//     console.log(key,value)
// }

// function sum (num1,num2) {
//     const result = num1 + num2;
//     console.log(result)
//     // console.log(result);
    
// }
// sum(10,20)

// const add = sum(10,30)
//  console.log(add)

// closer 

// function count (){
//     let counts = 0;
//     return function (){
//         counts =+1;
//         console.log(counts)
//     }

// }
// const result = count();
// result();
// result();
// result();

 
// const obj = {
//     name: 'tango Box',
//     price: 1200,
//     rett: 4.6,
//     name2: 'hocomax',
//     more: ['headphone','mackbook','hp','dell']
// }

// console.log(obj.more[1])


// const a = 10;

// const first = () =>{
//     secend()
//     console.log(' i am first fun')
// }

// const secend = () => {
//     third()
//      console.log('i am secend fun')
// }

// const third = () => {
//      console.log('i am third fun')
// }

// const b = 20;

// first();

// console.log('ami sober ses e asbo')
 
// function personFos () {
//     setTimeout (() => {
//         console.log('fuckha ready')
//     }, 8000)
// }

//  personFos();
//  const products = [
//     {name: 'vivo', price: 250000, color: 'Black', },
//     {name: 'vivo', price: 250000, color: 'Black', },
//     {name: 'vivo', price: 250000, color: 'Black', },
//     {name: 'xiomi', price: 250000, color: 'Black', },
//     {name: 'oppo', price: 250000, color: 'Black', },
//  ]

// const obj = ()

// const removen =products.filter(p => p.name !== "vivo")
// console.log(removen)
 

function expect (val) {
   return{
       toBe: function(otherval){
           if(otherval === val){
               return true
           }else{
               throw new error ("not equale")
           }
       },
       notToBe: function(otherval){
           if(otherval !== val){
               return true;
           }else{
               throw new error("equale")
           }
       }
   }
}

//  console.log(expect(5).toBe())
console.log(expect(5).notToBe(7))


