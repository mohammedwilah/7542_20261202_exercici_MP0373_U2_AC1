// GUARRADAS VARIAS
//javascrypt es un lenguaje no tipado, el tipado se deduce o se infiere

//window.alert("HOLA MOHA")

// =========================================================================
// BLOC 1: PRIMERS CONTACTES (SENSE VARIABLES)
// =========================================================================

// TASCA 1: Finestra emergent (alert)
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() { 
alert("HOLA MUNDO")

}

// TASCA 2: Escriure un missatge fix a la consola
btnT2.addEventListener('click', executarTasca2);

function executarTasca2() {
  console.log('HOLA MUNDO');
}

// TASCA 3: Modificar text del DOM directament
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
        //outT3.textContent = "Texto modificado desde JS";
        outT3.innerHTML = "<b>Texto modificado desde JS<b/>";
}

// TASCA 4: Operació matemàtica directa al DOM
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
        
        outT4.textContent = 15 + 27;    

}

// TASCA 5: Buidar un element del DOM
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
        outT5.textContent = "";
}

// TASCA 6: Canviar propietat CSS directa (.style)
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
        outT6.style.backgroundColor = "yellow";
        outT6.style.border = "3px solid purple";
         outT6.style.color = "red";
}


// =========================================================================
// BLOC 2: VARIABLES, TIPUS I LECTURA D'INPUTS
// =========================================================================

// TASCA 7: Crear una variable (const) i mostrar-la al DOM
btnT7.addEventListener('click', executarTasca7);

function executarTasca7() {
        let variable1 = "Nuevo contenido";
        outT7.textContent = variable1;
        //let variable1 = 8;
       // outT7.textContent = "Mi numero favorito es el " + variable1 + "porque era el dorsal de Kobe Bryant"

}

// TASCA 8: Variable que canvia (let) - Comptador de clics
btnT8.addEventListener('click', executarTasca8);

 let contador = 0; // contador pasa a ser una VARIABLE GLOBAL

function executarTasca8() {
    //contador = contador +1;
    if (contador <20 ) {
    contador++;
    outT8.textContent = `Clics: ${contador}`;
} //para limitar hasta cierto numero
else{
    outT8.textContent = `Clics: ${contador}. Has llegado al limite de clicks, reinicia la pagina web`;
    outT8.style.color = "red";
}

}

// TASCA 9: Llegir una variable del DOM i mostrar-la al DOM
btnT9.addEventListener('click', executarTasca9);

function executarTasca9() {
   outT9.textContent = inT9.value;
}

// TASCA 10: Llegir una variable i treure-la per consola
btnT10.addEventListener('click', executarTasca10);


function executarTasca10() {
//Leer valor del input inT9
let variable = inT10.value; 
//meter valor input en outT9
console.log(variable);

}

// TASCA 11: Llegir una variable del DOM i mostrar el seu tipus
btnT11.addEventListener('click', executarTasca11);

function executarTasca11() 
{
    let dato = inT11.value;
    let tipoDato = typeof dato;
    outT11.textContent = tipoDato;

}

// TASCA 12: Llegir del DOM, convertir a número i mostrar nou tipus
btnT12.addEventListener('click', executarTasca12);

function executarTasca12() 
{
      let dato = inT11.value;
    let datoConvertido= Number(dato);
    let tipoDato = typeof datoConvertido
    outT12.textContent = tipoDato;
}

// TASCA 13: Llegir dues variables del DOM, sumar-les i mostrar resultat
btnT13.addEventListener('click', executarTasca13);

function executarTasca13() 
{
    let num1 = Number(inT13A.value)
    let num2 = inT13B.value
    let suma = num1 + Number(num2)   
    outT13.textContent = suma
}


// =========================================================================
// BLOC 3: CONDICIONALS (PRESA DE DECISIONS)
// =========================================================================

// TASCA 14: Llegir edat i dir si és major o menor d'edat
btnT14.addEventListener('click', executarTasca14);

function executarTasca14() 
//sentencias de control = if i for
{
    let edad = inT14.value
    let mensaje = ""
    if (edad >= 18)
    {
        outT14.textContent = "Ets mayor d'edat"
    }
    else 
    {
        outT14.textContent = "Ets menor d'edat"
    }
}

// TASCA 15: Endevina el número secret (Igualtat estricte ===)
btnT15.addEventListener('click', executarTasca15);
  //Lo sacamos para que sea global y no canvie cada click  
    let numSecreto = Math.floor(Math.random()*5+1)
function executarTasca15() 
{
    let numUsuario = inT15.value;
    let mensaje = ""
    if(numSecreto == numUsuario)
        {
            mensaje = "has acertado"
        }
    else
        {
            mensaje = "has fallado"
        }
        outT15.textContent = mensaje
}

// TASCA 16: Llegir any de naixement i indicar generació
btnT16.addEventListener('click', executarTasca16);

function executarTasca16() 
{
    let anyo = inT16.value
    let mensaje = "";
    if (anyo >=2025)
        mensaje ="Eres generación beta"
    else if (anyo>= 2013 )
        mensaje = "Eres de generación alfa"
     else if (anyo>= 1997 )
        mensaje = "Eres de generación z"
    else{
        mensaje= "Eres de alguna generación"}
        outT16.textContent = mensaje 
  
}


// =========================================================================
// BLOC 4: BUCLES I ITERACIONS
// =========================================================================

// TASCA 17: Compte endavant per consola amb bucle for clàssic
btnT17.addEventListener('click', executarTasca17);

function executarTasca17() 
{
    let num = inT17.value
    for (let i=0;i<= num;i++)
    {
        console.log(i)
    }
}

// TASCA 18: Compte enrere per consola amb for clàssic
btnT18.addEventListener('click', executarTasca18);

function executarTasca18() 
{
    let num = Number(inT18.value);

    for (let i = num; i >= 0; i--)
    {
        console.log(i);
    }
}

// TASCA 19: Compte enrere al DOM sense setInterval
btnT19.addEventListener('click', executarTasca19);

function executarTasca19() 
{
    let num = Number(inT19.value);
    let mensaje = "";

    for (let i = num; i >= 0; i--)
    {
        mensaje += i + " ";
    }

    outT19.textContent = mensaje;
}