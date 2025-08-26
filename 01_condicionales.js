/* UNIDAD 3 CONDICIONALES IF, ELSE IF, ELSE, SWITCH   */
/* DEFINICION: las condicionales se definen como estructuras de control, las cuales ejecutan un bloque de codigo si la condicion a analizar es verdadera  */

/* Estructura  Condicional IF  */

/* if(condicion){
   codigo a ejecutar si la condicion es es verdadera
} 
ejemplo
*/
if(10>5){
  console.log('10 es mayor que 5') /* se imprime mensaje */
}

/* Ejemplo 2 */

let edad = 20
let limite = 30
if(edad < limite){
    console.log(`tienes ${edad} te faltan ${limite - edad} para llegar a ${limite}`) 
    
}

/* else if : nos ayuda a evaluar diferentes condiciones */

/* ejemplo */

let calificacion = 5;
const maxCalificacion = 5;

if(calificacion === maxCalificacion){
    console.log('excelente')
} else if (calificacion >= 2 && calificacion < maxCalificacion){
    console.log('puedes hacerlo mejor')
} else if(calificacion === 1){
    console.log(' reprobado')
}

/* Condicional else: se ejecuta cuando ninguna de las condiciones anteriores es verdadera  */

/* ejemplo */

let elsecalificacion = 0; /* 0 no entra en ningun rango de opcion (falso) por lo tanto se correo el else */
const elsemaxCalificacion = 5;

if(elsecalificacion === elsemaxCalificacion){
    console.log('excelente')
} else if (elsecalificacion >= 2 && elsecalificacion < elsemaxCalificacion){
    console.log('puedes hacerlo mejor')
} else if(elsecalificacion === 1){
    console.log(' reprobado')
}else{
    console.log('el alumno no presenta calificaciones')
}

/* switch: se usa cuando hay varios casos a evaluar, su estructura es: */

/* switch(){
      case '' : se plantea la condicion
      
      break; se usa para separar las condiciones

      default: el default funciona como un else se ejecuta cuando no se cumple ningua condicion

    }
 */

/* ejemplo: meses del ano */

let mes = 'junio';


switch(mes){
  case 'enero':
     console.log('primer mes del ano');
  break;
  case 'febrero':
    console.log('el mes mas corto de todos');
  break;
  case'marzo':
     console.log('este mes puede ser frio')
  break;
  case 'abril':
    console.log('se replantean objetivos')
  break;
  case 'mayo':
    console.log('el tiempo esta que corre');
  break;
  case 'junio': 
    console.log('el semestre esta por terminar')
  break;
  case 'julio':
    console.log('llego el verano');
   break;
   default:
    console.log('ingresa un mes del primer semestre de este ano')          
}

/* NOTA:
Errores comunes a destacar:
Usar = en vez de == o ===.
Olvidar el break en switch (provoca que se ejecuten varios casos).
No cubrir el caso else o default. */