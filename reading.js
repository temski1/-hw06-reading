// a week of reading
let sum = 0;
let bigDays =0;
let readDays = 0;
for (let day = 1;day <= 7;day++){
    const pages = 10 + day;
if(day === 4) {
    continue

}
 sum += pages;
 readDays++;
 if (pages > 13)   {bigDays++;

 }
 console.log(day,pages,sum);
}
const average = sum / readDays
console.log("sum:" ,sum);
console.log("big days:",bigDays);
console.log("average:",average);
let bookPages = 0
let bookDays = 0
while (bookPages < 200) {
    bookPages += 15;
    bookDays ++;
}
console.log("book days:",bookDays);