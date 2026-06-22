function calculateBMI(){

    let weight =
    Number(document.getElementById("weight").value);

    let height =
    Number(document.getElementById("height").value);

    let bmi =
    weight / (height * height);

    let message = "";

    if(bmi < 18.5){
        message = "Underweight";
    }
    else if(bmi < 25){
        message = "Normal Weight";
    }
    else if(bmi < 30){
        message = "Overweight";
    }
    else{
        message = "Obese";
    }

    document.getElementById("result").textContent =
    "BMI: " + bmi.toFixed(2) + " - " + message;
}