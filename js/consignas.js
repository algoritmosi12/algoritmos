export default [
  {
    categoria: "Selección",
    consigna: `Escribir un programa que reciba un número y determine si es positivo, negativo o igual a cero.`,
    solucion: `let num;
num = +prompt('Escriba un número');

if (num < 0) {
  console.log('El número es negativo');
} else if (num > 0) {
  console.log('El número es positivo');
} else {
  console.log('El número es cero');
}`
  },
  {
    categoria: "Base",
    consigna: `Escriba un programa donde declare una variable, le asigne su nombre como valor y muestre por pantalla un saludo personalizado. Por ejemplo: “Hola José”`,
    solucion: `let nombre;
nombre="Alberto";
console.log("Hola", nombre)`
  },
  {
    categoria: "Base",
    consigna: `Escriba un programa que solicite al usuario un valor numérico y muestre su siguiente.`,
    solucion: `let num;
num =+prompt("escriba un número");
console.log("El siguiente es: ", num+1)`
  },
  {
    categoria: "Base",
    consigna: `Escriba un programa que solicite al usuario dos palabras e indicarle cúantos caracteres tienen en total.`,
    solucion: `let pal1;
let pal2;
pal1 = prompt("escriba la primera palabra");
pal2= prompt("escriba la segunda palabra");
console.log("el total de letras es: ", pal1.length + pal2.length)
`
  },
  {
    categoria: "Base",
    consigna: `Escriba un programa que muestre por pantalla “Hola mundo”`,
    solucion: `console.log("Hola mundo");`
  },
  {
    categoria: "Base",
    consigna: `Escriba por pantalla un programa que muestre el resultado de 3 + 4`,
    solucion: `console.log(3+4)`
  },
  {
    categoria: "Base",
    consigna: `Escriba un programa que solicite al usuario dos números, sumarlos y mostrar el resultado.`,
    solucion: `let num1;
let num2;
num1=+prompt("escriba un numero");
num2=+prompt("escriba otro numero");
console.log("resultado de la suma: ", num1+num2);`
  },
  {
    categoria: "Selección",
    consigna: `Escribir un programa que reciba dos números e indique cuál es el mayor o si ambos son iguales.`,
    solucion: `let num1;
let num2;
num1=+prompt("Escriba un número");
num2=+prompt("Escriba otro número");
if(num1>num2){
   console.log("El primer número es mayor");
}else if(num1<num2){
   console.log("El primer número es mayor");
}else{
   console.log("Ambos son iguales");
}`
  },
  {
    categoria: "Selección",
    consigna: `Escribir un programa que reciba un número y determine si es par o impar.`,
    solucion: `let numero;
numero=+prompt("Escriba un número");
if(numero%2 == 0){
   console.log("El número es par");
}else{
   console.log("El número es impar");
}`
  },
  {
    categoria: "Selección",
    consigna: `Escribir un programa que reciba la nota de un alumno y muestre si está desaprobado (menor a 6) o aprobado (6 o más).`,
    solucion: `let nota;
nota =+prompt("Escriba la nota");
if(nota>=6){
   console.log("El estudiante está aprobado");
}else{
   console.log("El estudiante está desaprobado");
}`
  },
  {
    categoria: "Selección",
    consigna: `Escribir un programa que reciba el precio de un producto y, en caso de que supere los 10000, aplique un descuento del 10% mostrando el precio final.`,
    solucion: `let precio;
precio =+prompt("indique el precio del producto");
if(precio>10000){
   console.log("precio final", precio -(precio*0.1))
}`
  },
  {
    categoria: "Selección",
    consigna: `Escribir un programa que reciba tres números entre 1 y 100 y muestre cuál es el mayor.`,
    solucion: `let num1;
let num2;
let num3;

num1=+prompt("Escriba el primer número");
num2=+prompt("Escriba el segundo número");
num3=+prompt("Escriba el tercero número");

if(num1>num2 && num1>num3){
   console.log("el mayor es el número 1");
}else if(num2>num1 && num2>num3){
   console.log("el mayor es el número 2");
}else if(num3>num1 && num3>num2){
   console.log("el mayor es el número 3");
}
//no considera números repetidos`
  },
  {
    categoria: "Selección",
    consigna: `Escribir un programa que reciba un número y determine si es divisible por 2, por 3, por ambos o por ninguno.`,
    solucion: `let num;
num=+prompt("Escriba un numero");
if(num%2==0 && num%3==0){
       console.log("numero dibisible por 2 y 3");)
   }else if(num%2==0){
       console.log("el número es divisible por 2");
   }else if(num%3==0){
       console.log("el número es divisible por 3");
   }else{
       console.log("el número no es divisible por 2 ni por 3");
   }
   
`
  }
];
