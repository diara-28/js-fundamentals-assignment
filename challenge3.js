// loop
let oddCount= 0;
let evenCount= 0;

for (let number = 1; number <= 20; number++) {
    if (number % 2 == 0) {
        console.log(number+ "is even");
        evenCount++;
    }  else{
        console.log(number+ "is odd");
        oddCount++;
    }
    
}

//Summary

console.log("Summary:");
console.log("even numbers:", evenCount);
console.log("odd numbers:", oddCount);