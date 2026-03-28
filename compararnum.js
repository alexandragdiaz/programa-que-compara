// 17.3 - SA-LPD1 - Práctica de Comparación de Números
const prompt = require("prompt-sync")();

// * pedir numros al usuario
let num1 = prompt("Ingresa el primer numero");
let num2 = prompt("Ingresa el segundo numero");
let num3 = prompt("Ingresa el tercer numero");

//convertir los datos de texto a numeros ya que promt los trae en formato texto

num1 = Number(num1);
num2 = Number(num2);
num3 = Number(num3);


// * Validamos si los 3 numeros son iguales
if (num1 === num2 && num2 ===num3) {
} else {
    //creamos un array con los numeros
    let numeros = [num1, num2, num3];

    // 5. Ordenamos de menor a mayor usando sort()
    numeros.sort(function(a, b) {
        return a - b;   // si es negativo, a va antes que b
    });



// ? Mostrar de mayor a menor (invirtiendo el orden)
console.log("Orden de mayor a menor:");
console.log(numeros[2], numeros[1],numeros[0]);


// ? Identificamos cada posición
let menor = numeros[0];
let medio = numeros[1];
let mayor = numeros[2];

// * Mostramos 
console.log("El numero menor es:", menor);
console.log("El numero del medio es", medio);
console.log("El numero mayor es", mayor);

}
