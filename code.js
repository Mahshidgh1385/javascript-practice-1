const weightMark = Number(prompt("enter your weight,mark?"));
const heightMark = Number(prompt("enter your height,mark?") / 100);

const weightJohn = Number(prompt("enter your weight,john?"));
const heightJohn = Number(prompt("enter your height,john?") / 100);

const bmiMark = weightMark / (heightMark ** 2);
const bmiJohn = weightJohn / (heightJohn ** 2);

const markHigherBmi = bmiMark > bmiJohn;


alert(`bmi mark is ${bmiMark} and
    bmi john is ${bmiJohn}.
    `)
alert(`is mark's  bmi larger than john's or not? ${markHigherBmi}`);

