// 1.
const student = {
  name: "Ivan",
  age: 21,
  skills: ["js", "css"]
};


const { name, age } = student;
console.log(name); 
console.log(age);


const { skills: [firstSkill, secondSkill] } = student;
console.log(firstSkill); 
console.log(secondSkill); 


function printStudent({ name, age }) {
  console.log(`Student ${name}, age ${age}`);
}

printStudent(student); 


console.log("\n-----------------------------------\n");


// 2.

function sumAndMultiply(first, ...rest) {
  const sum = rest.reduce((acc, num) => acc + num, 0);
  return sum * first;
}

console.log(sumAndMultiply(2, 3, 4)); // (3+4)*2 = 14


const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];


const combinedArray = [
  ...arraySecond,
  ...arrayFourth, 
  ...arrayFirst,  
  ...arrayFiveth,
  ...arrayThird   
];

console.log(combinedArray); 