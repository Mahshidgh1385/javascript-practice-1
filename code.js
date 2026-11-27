const weightMark = Number(prompt("enter your weight,mark?(kg)"));
const heightMark = Number(prompt("enter your height,mark?(cm)") / 100);

const weightJohn = Number(prompt("enter your weight,john?(kg)"));
const heightJohn = Number(prompt("enter your height,john?(cm)") / 100);

const bmiMark = weightMark / (heightMark ** 2);
const bmiJohn = weightJohn / (heightJohn ** 2);

if (bmiMark>bmiJohn){
    alert("mark's bmi id higher than john");
}else{
    alert("john's bmi id higher than mark");
}

