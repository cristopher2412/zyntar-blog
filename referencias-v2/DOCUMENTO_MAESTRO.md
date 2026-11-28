# Zyntar++ — documentación preliminar v0.2

Redacción aprobada progresivamente en el chat; reglas técnicas pendientes de cotejo.

# ¿Qué es Zyntar++?
Zyntar++ es un lenguaje de programación de propósito educativo, desarrollado por estudiantes de Ingeniería en Sistemas Computacionales del Instituto Tecnológico Superior de Huetamo.

Su diseño se basa en una sintaxis propia que permite desarrollar programas mediante variables, operadores, estructuras condicionales, ciclos y arreglos. Utiliza palabras reservadas y reglas gramaticales específicas que le proporcionan una identidad propia.

Zyntar++ surge como un proyecto académico de la materia de Lenguajes y Autómatas, en el que se aplican conocimientos relacionados con expresiones regulares, análisis léxico, sintáctico y semántico.

---

# Propósito de Zyntar++
El propósito de Zyntar++ es facilitar la comprensión de los fundamentos de la programación mediante una sintaxis clara, organizada y fácil de interpretar.

Busca que los estudiantes desarrollen habilidades de pensamiento lógico, resolución de problemas y construcción de algoritmos, al mismo tiempo que comprenden las reglas que conforman un lenguaje de programación.

Además, pretende servir como una herramienta educativa para identificar errores en el código y comprender los procesos de análisis que intervienen en la validación de un programa.

---

# Características principales
- Sintaxis propia: palabras reservadas y reglas gramaticales propias.
- Enfoque educativo: diseñado para aprender los fundamentos de la programación.
- Programación estructurada: organización mediante secuencias, condiciones y ciclos.
- Tipos de datos: enteros, decimales, cadenas, caracteres y booleanos.
- Validación de código: herramienta orientada a identificar errores; integración pendiente.
- Aprendizaje práctico: documentación y programas de ejemplo.

---

# Origen y significado del nombre Zyntar++
El nombre Zyntar++ nace de la idea de crear un lenguaje de programación con una identidad original, moderna y diferente.

La palabra «Zyntar» representa la unión entre la sintaxis, la lógica y la creatividad, tres elementos fundamentales en el desarrollo de software. Su pronunciación y escritura buscan transmitir una identidad tecnológica y futurista.

El símbolo «++» representa el crecimiento, la evolución y la mejora continua, reflejando el propósito del equipo de ampliar sus conocimientos y desarrollar nuevas soluciones mediante la programación.

De esta manera, Zyntar++ representa una nueva forma de aprender, crear y evolucionar a través del código.

Significado adoptado por el equipo como propuesta de identidad. Eslogan: **Transforma la lógica en código.** Aprende. Crea. Evoluciona.

---

# Alfabeto permitido
El alfabeto de Zyntar++ está compuesto por los caracteres, números y símbolos que se utilizan para construir instrucciones, declarar variables, representar valores y establecer expresiones.

| Categoría | Caracteres |
|---|---|
| Mayúsculas | A-Z |
| Minúsculas | a-z |
| Dígitos | 0-9 |
| Aritméticos | `+ - * / %` |
| Comparación | `> < >= <= == !=` |
| Asignación | `= += -= *= /=` |
| Lógicos | `&&`, `\|\|`, `!` |
| Delimitadores | `( ) { } [ ]` |
| Puntuación | `; , . :` |
| Comillas | dobles y simples |
| Espacios | espacios, tabulaciones y saltos de línea |

Fuente: PDF, pp. 4–10. Los dos puntos están documentados como símbolo, pero su función sintáctica no está confirmada. El repertorio dentro de cadenas requiere revisión independiente. Mostrar cuadrícula visual de caracteres.

---

# Identificadores
Los identificadores son nombres de variables, funciones, arreglos y otros elementos del programa.
1. Comenzar con una letra.
2. Después pueden contener letras y números.
3. No incluir espacios ni símbolos especiales.
4. Distinguir mayúsculas y minúsculas.
5. No coincidir con palabras reservadas (cotejar con el validador).

Expresión preliminar: `[A-Za-z][A-Za-z0-9]*`. El primer grupo exige una letra, el segundo admite letras y números; el asterisco permite cero o más caracteres adicionales.

Válidos: edad, nombreAlumno, numero1, precioTotal, Resultado, A1.
Inválidos: 2edad, nombre alumno, numero_1, precio-total, @Resultado, 1A.

Fuente: PDF p. 10. Incorporar comprobador interactivo.

---

# Tipos de datos
Definen la clase de información que almacena una variable, sus límites y las operaciones aplicables.

| Tipo | Función | Capacidad documentada | Ejemplo propuesto |
|---|---|---|---|
| ent | Entero | −2147483648 a 2147483647 | `ent edad = 20;` |
| Deci | Decimal | aproximadamente ±3.4 × 10³⁸, 6–7 dígitos de precisión | `Deci precio = 25.50;` |
| Wor | Cadena | 0–255 caracteres | `Wor nombre = "Carlos";` |
| VF | Booleano | verdadero o falso | `VF activo = verdadero;` |
| lett | Carácter | exactamente uno | `lett letra = 'A';` |

Los límites y literales deben verificarse con el validador. Fuente: PDF pp. 2–3.

## Estructurados
Los vectores almacenan múltiples valores. Ejemplo documentado: `Deci calificaciones[5];`. Representar cinco celdas con índices 0–4 y valores 8.5, 9.0, 7.5, 10.0, 9.5. Acceso: `calificaciones[0]`; asignación propuesta: `calificaciones[0] = 8.5;`.

## Especiales
Documentación en desarrollo. No incorporar null, void u otros tipos sin autorización.

## Variables
Declaración: `tipo identificador;`. Inicialización: `tipo identificador = valor;`. Incorporar tarjetas y comprobador de tipos.

---

# Catálogo léxico
Las palabras reservadas tienen un significado específico y no deben utilizarse como identificadores; comprobar esta restricción en el validador. Distinguir palabras reservadas, funciones integradas y literales.

| Elemento | Categoría | Función |
|---|---|---|
| ent | Tipo | Enteros |
| Deci | Tipo | Decimales |
| Wor | Tipo | Cadenas |
| VF | Tipo | Booleanos |
| lett | Tipo | Caracteres |
| inicio | Estructura | Comienza el programa |
| fin | Estructura | Termina el programa |
| si | Condicional | Evalúa una condición |
| oh | Condicional | Alternativa |
| mientras | Ciclo | Repite mientras la condición sea verdadera |
| para | Ciclo | Recorre una secuencia |
| en | Ciclo | Indica la secuencia |
| stop | Ciclo | Interrumpe el ciclo |
| funcion | Función | Declara una función |
| back | Función | Devuelve un resultado |
| leer() | Integrada | Recibe información |
| mostrar() | Integrada | Presenta información |
| rongo() | Integrada | Genera secuencia numérica |
| verdadero | Literal | Valor lógico verdadero |
| falso | Literal | Valor lógico falso |

Catálogo preliminar de 20 elementos. Fuente: PDF pp. 2–3,14; literales y escritura rongo pendientes de cotejo (en ejercicios aparece rango). Ejemplos de escritura incorrecta: Ent, deci, wor, vf, Lett, Mostrar(), Inicio. Implementar diccionario con búsqueda y filtros por categoría y botón copiar.

---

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

---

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

---

# Estructuras de control
Determinan el orden del procesamiento: secuenciales, condicionales e iterativas.

## Secuencia
```text
inicio
    ent base = 10;
    ent altura = 5;
    ent area;
    area = base * altura;
    mostrar(area);
fin
```
Resultado esperado: 50.

## Condicional simple y doble
```text
si (edad >= 18) {
    mostrar("Mayor de edad");
}
oh {
    mostrar("Menor de edad");
}
```
Sin `oh`, se trata del condicional simple. Para múltiples alternativas, utilizar anidación según ejercicio de descuentos. La variante `oh si` debe comprobarse.

## Mientras
```text
inicio
    ent contador = 1;
    mientras (contador <= 5) {
        mostrar(contador);
        contador += 1;
    }
fin
```
Resultado esperado: 1 a 5. Confirmar paréntesis.

## Para
```text
para ent i en rongo(1, 11) {
    mostrar(i);
}
```
Resultado esperado: 1 a 10; confirmar límite superior exclusivo y escritura rongo.

## Interrupción
```text
inicio
    para ent i en rongo(1, 11) {
        si (i == 5) {
            stop;
        }
        mostrar(i);
    }
fin
```
Resultado esperado: 1,2,3,4. Confirmar sintaxis de stop y anidación. Las muestras son propuestas no comprobadas.

---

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

---

# Ejercicios y validación
Consultar los cuatro archivos de ejemplos, adaptados del PDF pp. 16–18. Se incorporaron inicio/fin, rongo provisional y anidación de descuentos. Son borradores, no programas comprobados. Los demás ejercicios mencionados en el historial no están disponibles en este paquete; no recrearlos como originales.

Cada vista incluye planteamiento, objetivo, código, explicación paso a paso, diagrama, entradas, resultados esperados, casos de prueba, evidencia real y botón Abrir en Playground. Filtros: básico, intermedio, avanzado. Distinguir validación léxica, sintáctica, semántica y ejecución real. Mantener estados pendientes hasta comprobarlos. Comentarios dentro del código pendientes de confirmar su sintaxis.

---

# Recursos visuales
Usar SVG o Mermaid editable, paleta aprobada, Inter y JetBrains Mono. Incluir diagramas de flujo por ejercicio, esquema de clasificación léxica, anatomía de programa, tabla de tokens, representación de vectores y funciones. Ver carpeta diagramas.

## Identidad gráfica
Logotipo provisional: Z estilizada con degradado morado/azul y dos signos +. Eslogan: Transforma la lógica en código. Aprende. Crea. Evoluciona.

## Resaltado de sintaxis
Palabras reservadas #C084FC; tipos #60A5FA; cadenas #86EFAC; números #FBBF24; operadores #F9A8D4; integradas #67E8F9; identificadores #F8FAFC; comentarios #94A3B8 (sintaxis pendiente).

## Evidencias
Cada captura debe acompañarse de código, clase de prueba, resultado real, errores y explicación. No fabricar evidencias. Los laboratorios son simulaciones educativas, no ejecuciones de Zyntar++. Ver LABORATORIOS.md.
