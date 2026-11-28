# Funciones, entrada, salida y excepciones
Las funciones organizan instrucciones reutilizables. El PDF define `funcion` y `back`, pero no formaliza declaración, parámetros, alcance ni retorno.

## Propuesta pendiente de validación
```text
inicio
    funcion ent sumar(ent a, ent b) {
        ent resultado = a + b;
        back resultado;
    }
    ent total = sumar(10, 20);
    mostrar(total);
fin
```
Resultado esperado: 30. Parámetros son las variables que reciben datos; argumentos son los valores enviados en una llamada. `back` devuelve un resultado. No publicar esta sintaxis como definitiva.

## Entrada y salida
`leer(identificador);` recibe información en una variable declarada. `mostrar("Hola mundo");` muestra texto; `mostrar(edad);` muestra un valor; `mostrar("La edad es:", edad);` muestra varios argumentos según ejemplos del PDF.

## Errores y excepciones
Errores léxicos: caracteres no reconocidos (ej. @). Sintácticos: falta de punto y coma. Semánticos: tipos incompatibles. Detectarlos no equivale a capturar excepciones durante ejecución. No inventar try/catch ni equivalentes.

Prevención mediante condicional (propuesta):
```text
inicio
    Deci numero = 10;
    Deci divisor = 0;
    Deci resultado;
    si (divisor != 0) {
        resultado = numero / divisor;
        mostrar(resultado);
    }
    oh {
        mostrar("Error: division entre cero");
    }
fin
```
Esto es prevención, no manejo formal de excepciones. Confirmar compatibilidad de enteros asignados a Deci.
