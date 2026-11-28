# Sintaxis y gramática formal
La sintaxis establece las reglas de organización de las instrucciones. Un programa se propone delimitado por inicio y fin; declaraciones, asignaciones e instrucciones simples terminan con punto y coma. Las llaves delimitan bloques, los paréntesis agrupan expresiones y argumentos, los corchetes permiten arreglos, las comillas dobles delimitan cadenas y las simples caracteres. Respetar mayúsculas y minúsculas.

```text
inicio
    ent numero = 10;
    ent doble;
    doble = numero * 2;
    mostrar(doble);
fin
```
Resultado esperado: 20.

## Gramática léxica preliminar
| Token | Patrón |
|---|---|
| Identificador | `[A-Za-z][A-Za-z0-9]*` |
| Entero | `[0-9]+` |
| Decimal | `[0-9]+\.[0-9]+` |
| Cadena | `"[^"\r\n]*"` |
| Carácter | `'[^'\r\n]'` |
| Booleano | `(verdadero\|falso)` |

Los signos negativos pueden requerir token separado; cotejar con el analizador. Los patrones son preliminares.

## EBNF
`=` define producción, `|` alternativa, llaves repetición, corchetes opción, comillas literal, `;` fin de producción. Ver archivo grammar/preliminar.ebnf, que no constituye una gramática completa.

## Análisis
Léxico: identifica tokens; sintáctico: comprueba estructura; semántico: comprueba coherencia. Ejemplo `ent edad = 18;`: tipo, identificador, asignación, literal entero, delimitador. Incorporar explorador de tokens.

| Error de ejemplo | Explicación | Corrección |
|---|---|---|
| `ent edad = 18` | Falta ; | `ent edad = 18;` |
| `Ent edad = 18;` | Tipo mal escrito | `ent edad = 18;` |
| `ent 2edad = 18;` | Identificador inválido | `ent edad2 = 18;` |
| `Wor nombre = "Juan;` | Cadena sin cierre | `Wor nombre = "Juan";` |
| `ent edad = "Hola";` | Incompatibilidad | `ent edad = 18;` |

Son casos para probar, no resultados reales.
