//EJERCICIO PRINCIPAL
// Juego del número secreto

let numeroSecreto = 0; 
let intentos = 0;
let listaNumerosSorteados = []; 
let numeroMaximo = 10; 

console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número secreto en ${intentos} ${intentos === 1 ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', 'El número es menor');
        } else {
            asignarTextoElemento('p', 'El número es mayor');
        }     
        intentos++; 
        limpiarCaja();
    }
    
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p', 'Ya se sortearon todos los números posibles.');
    } else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto(); 
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado; 
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1', 'Juego del numero secreto');
    asignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}.`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    console.log(numeroSecreto);
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');  

}

condicionesIniciales();

//EJERCICIOS DE PRÁCTICA

//1
/*function saludar() {
    console.log('¡Hola, mundo!');
    return;
}

saludar();*/

//2
/*function nombre() {
    let nombre = prompt('¿Cuál es tu nombre?');
    console.log(`Hola, ${nombre}!`);
    return nombre;
}

nombre();*/

//3
/*function double(){
    let userNumber = parseInt(prompt('Ingrese un número:'));
    console.log(`El doble es ${userNumber * 2}`);
    return userNumber * 2;
}

double();*/

//4
/*function tresNumeros() {
    let num1 = parseInt(prompt('Ingrese el primer número:'));
    let num2 = parseInt(prompt('Ingrese el segundo número:'));
    let num3 = parseInt(prompt('Ingrese el tercer número:'));
    let suma = num1 + num2 + num3;
    let promedio = suma / 3;
    console.log(`La suma es ${suma} y el promedio es ${promedio}`);
    return { suma, promedio };
}

tresNumeros();*/

//5
/*function grande(){
    let num1 = parseInt(prompt('Ingrese el primer número:'));
    let num2 = parseInt(prompt('Ingrese el segundo número:'));
    let máximo = Math.max(num1, num2);
    console.log(`El número más grande es ${máximo}`);
    return máximo;
}

grande();*/

//6
/*function multiplicar() {
    let num = parseInt(prompt('Ingrese un número:'));
    let resultado = num * num;
    console.log(`El resultado es ${Math.floor(resultado)}`);
    return Math.floor(resultado);
}

multiplicar();*/

//7
/*function IMC (altura, peso) {
    let indice = peso / (altura * altura);
    console.log (`Tu IMC es ${indice}`);
    return indice;
}

IMC(1.73, 75);*/ // Ejemplo de uso de la función IMC con altura 1.75 m y peso 70 kg
// Puedes cambiar los valores de altura y peso según sea necesario

//8
/*function dolarAPeso(dolar) {
    let cambio = 1350;
    let resultado = dolar * cambio;
    console.log(`El resultado es ${resultado}`);
    return resultado;
}

dolarAPeso(100);*/ // Ejemplo de uso de la función dolarAPeso con 100 dólares
// Puedes cambiar el valor de dolar según sea necesario

//9
/*function rectangulo(altura, base) {
    let area = altura * base;
    let perimetro = (altura * base) * 2;
    console.log(`El área es ${area} y el perímetro es ${perimetro}`);
    return { area, perimetro };
}

rectangulo(5, 10);*/ // Ejemplo de uso de la función rectangulo con altura 5 y base 10
// Puedes cambiar los valores de altura y base según sea necesario

//10
/*function circulo(radio) {
    let area = 3.14 * (radio * 2);
    let perimetro = radio * (2 * 3.14);
    console.log(`El área es ${area} y el perímetro es ${perimetro}`);
    return { area, perimetro };
}

circulo(5);*/ // Ejemplo de uso de la función circulo con radio 5
// Puedes cambiar el valor de radio según sea necesario

//11
/*function tablarDeMultiplicar(num) {
    prompt('Ingrese un número:');
    let i = 1; // Inicializa el contador en 1
    let tabla; // Declara la variable tabla fuera del bucle para que esté accesible después

    // Utiliza un bucle while para iterar desde 1 hasta 10
    while (i <=10 && i >= 1) { // Verifica que i esté dentro del rango de 1 a 10
        // Calcula la multiplicación del número ingresado por el contador i
        // y almacena el resultado en la variable tabla
        let tabla = i * num;
        i++; // Incrementa el contador en cada iteración
        // Imprime el resultado de la multiplicación en cada iteración
        console.log(`La tabla de multiplicar de ${num} es ${tabla}`);
    }
    return tabla;
}

tablarDeMultiplicar(5);*/ // Ejemplo de uso de la función tablarDeMultiplicar con el número 5
// Puedes cambiar el valor de num según sea necesario


//12
//let listaGenerica = [];

//13
/*let lenguajesDeProgramacion = ['Javascript', 'C', 'C++', 'Kotlin', 'Python'];
lenguajesDeProgramacion.push('Java', 'Ruby', 'Golang');*/

//14
/*function listaDeLenguajes() {
    console.log(`Los lenguajes de programación son ${lenguajesDeProgramacion}`);
    return lenguajesDeProgramacion;
}

listaDeLenguajes();*/

//15
/*function listaDeLenguajesInversa() {
    console.log(`Los lenguajes de programación en orden inverso son ${lenguajesDeProgramacion.reverse()}`);
    return lenguajesDeProgramacion.reverse();
}

listaDeLenguajesInversa();*/

//16
/*function listaDeNumeros() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let suma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);
    let promedio = suma / numeros.length;
    console.log(`La suma de los números es ${suma} y el promedio es ${promedio}`);
    return { suma, promedio };
}

listaDeNumeros();*/ // Llama a la función para calcular la suma y el promedio de los números

//17
/*function listaDeNumerosMayorYMenor() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let mayor = Math.max(...numeros);
    let menor = Math.min(...numeros);
    console.log(`El número mayor es ${mayor} y el número menor es ${menor}`);
    return { mayor, menor };
}

listaDeNumerosMayorYMenor();*/ // Llama a la función para encontrar el número mayor y menor de la lista

//18
/*function listaDeNumerosSuma() {
    let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let suma = numeros.reduce((acumulador, numero) => acumulador + numero, 0);
    console.log(`La suma de los números es ${suma}`);
    return suma;
}

listaDeNumerosSuma();*/ // Llama a la función para calcular la suma de los números

//19
/*function listaPosicionParametro(parametro) {
    let lista = ['a', 'b', 'c', 'd', 'e'];
    let posicion = lista.indexOf(parametro);
    console.log(`La posición del parámetro ${parametro} es ${posicion}`);
    return posicion;
}

listaPosicionParametro('d');*/ // Llama a la función para encontrar la posición del parámetro 'c' en la lista

//20
/*function dosListas() {
    let lista1 =[1, 2, 3, 4, 5];
    let lista2 = [6, 7, 8, 9, 10];
    let listaCombinada = [...lista1, ...lista2];                   
    console.log(`La lista combinada es ${listaCombinada}`);
    return listaCombinada;
}

dosListas();*/ // Llama a la función para combinar las dos listas

//21
/*function listaAlCuadrado() {
    let numeros = [1, 2, 3, 4, 5];
    let listaCuadrada = numeros.map(numero => numero * numero); // Eleva al cuadrado cada número de la lista
    console.log(`La lista al cuadrado es ${listaCuadrada}`);
    return listaCuadrada;
}

listaAlCuadrado();*/ // Llama a la función para elevar al cuadrado cada número de la lista