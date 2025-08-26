/* 

Reto – Calculadora de IMC con Condicionales
Crea un programa que:

    .Declare dos variables: peso (kg) y altura (m).
    .Calcule el IMC con la fórmula:

    const imc = peso / (altura * altura);

    .Según el valor de imc, imprime:
    .Menos de 18.5 → "Bajo peso"
    .Entre 18.5 y 24.9 → "Normal"
    .Entre 25 y 29.9 → "Sobrepeso"
    .Mayor o igual a 30 → "Obesidad"

hazlo con if / else if / else y también con switch (true). */

let peso = 70;
let alturaCm = 1.80; 

const imc = peso / (alturaCm * alturaCm);
/* console.log(imc.toFixed(2)) */

if (imc < 18.5){
  console.log( `tu imc es ${imc.toFixed(2)} estas bajo de peso`)
} else if(imc >= 18.5 && imc <= 24.9){
   console.log(`tu imc es ${imc.toFixed(2)} tu peso es normal`) 
}else if (imc >= 25.9 && imc <= 29.9){
   console.log(`tu imc es ${imc.toFixed(2)} tienes sobrepeso`)
}else{
    console.log('tienes un problema de obesidad, consulta al medico')
}


/* usando Switch */

switch(true){
 case  imc < 18.5:
    console.log('muy bajo peso')
 break;   
 case imc >= 18.5 && imc <= 24.9:
    console.log('peso normal, muy bien')
 break;
 case imc >= 25.9 && imc <= 29.9:
    console.log('sobrepeso, hacer ejercicio')
 break; 
 default:
     console.log('obesidad, visita al medico')

} 