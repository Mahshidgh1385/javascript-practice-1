const weight = Number(prompt("enter your weight?(kg)"));
const height = Number(prompt("enter your height?(cm)")) / 100;


const BMI = weight / (height ** 2);


// with condition if/else
// if(BMI<18.5){
//     alert(`your BMI is ${BMI} and is Underweight}`);
// }else if(BMI>=18.5 & BMI<25){
//     alert(`your BMI is ${BMI} and is Normal}`);
// }else if(BMI>=25 & BMI<30){
//     alert(`your BMI is ${BMI} and is Overweight}`);
// }else{
//     alert(`your BMI is ${BMI} and is Obesity}`);
// }

//with switch
switch (BMI) {
    case BMI < 18.5:
        alert(`your BMI is ${BMI} and is Underweight}`);
        break;
    case BMI >= 18.5 & BMI < 25:
        alert(`your BMI is ${BMI} and is Normal}`);
        break;
    case BMI >= 25 & BMI < 30:
        alert(`your BMI is ${BMI} and is Overweight}`);
        break;
    default:
        alert(`your BMI is ${BMI} and is Obesity}`);
        break;

}




