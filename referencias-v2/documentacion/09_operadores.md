# Operadores
Permiten calcular, comparar, asignar y evaluar condiciones.

## Aritméticos
| Operador | Función | Ejemplo | Resultado |
|---|---|---|---|
| + | Suma | 10 + 5 | 15 |
| - | Resta | 10 - 5 | 5 |
| * | Multiplicación | 10 * 5 | 50 |
| / | División | 10 / 5 | 2 |
| % | Residuo | 10 % 3 | 1 |

## Comparación
| Operador | Función | Ejemplo | Resultado |
|---|---|---|---|
| > | Mayor | 10 > 5 | verdadero |
| < | Menor | 10 < 5 | falso |
| >= | Mayor o igual | 10 >= 10 | verdadero |
| <= | Menor o igual | 5 <= 10 | verdadero |
| == | Igualdad | 10 == 10 | verdadero |
| != | Diferencia | 10 != 5 | verdadero |

## Asignación
`=` asigna; `+=`, `-=`, `*=`, `/=` modifican y guardan. Ejemplo `x += 5;` equivale a `x = x + 5;`. No confundir `=` con `==`.

## Lógicos
`&&`: ambas condiciones verdaderas. `||`: al menos una verdadera. `!`: negación (corrección propuesta de la descripción errónea del PDF).

| A | B | AND | OR | NOT A |
|---|---|---|---|---|
| V | V | V | V | F |
| V | F | F | V | F |
| F | V | F | V | V |
| F | F | F | F | V |

Fuente: PDF pp. 4–7. Pendientes: precedencia, conversiones, división entera y división por cero. Incorporar cuatro laboratorios educativos.
