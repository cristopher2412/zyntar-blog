# Especificación de laboratorios interactivos
Implementar como componentes reutilizables en las vistas existentes, con accesibilidad por teclado, validación de entradas, modo claro/oscuro y mensajes explícitos de simulación educativa. No usar eval ni ejecutar código arbitrario.

| Recurso | Interacción y comportamiento |
|---|---|
| Alfabeto | Cuadrículas de letras, dígitos y símbolos |
| Identificadores | Entrada de texto; comprobar regex anclada y lista provisional de reservadas; mostrar cada regla |
| Tipos | Selector ent/Deci/Wor/VF/lett, literal editable, declaración generada; límites del PDF, aclarar reglas preliminares |
| Diccionario | 20 elementos, búsqueda por nombre y descripción, filtros por categoría, copiar |
| Aritmética | Dos números, selector + - * / %, mostrar expresión y resultado; rechazar vacíos y división por cero |
| Relacionales | Dos valores y selector > < >= <= == !=, resultado booleano |
| Asignación | Valor inicial y operando, selector = += -= *= /=, valor anterior y nuevo |
| Lógica | Dos booleanos conmutables, visualizar AND, OR y NOT A |
| Tokens | Seleccionar ent, edad, =, 18, ; de la declaración de ejemplo; mostrar clasificación y explicación |
| Condicional | Edad 0–100, iluminar rama verdadera/falsa según >=18 |
| Descuentos | Monto no negativo, 15% >1000, 10% >=500 y hasta 1000, 0% resto; mostrar ahorro y total |
| Mientras | Contador inicia 1; botón siguiente muestra 1–5, aumenta contador; al llegar a 6 termina; reiniciar |
| Para | Entero seleccionado, mostrar tabla 1–10, controlar desbordamientos en la simulación |
| Funciones | Dos enteros, simular suma y retorno; sintaxis pendiente de comprobación |
| Entrada/salida | Nombre hasta 255 caracteres, simular consola de saludo |
| Suma | Dos enteros, suma dentro de rango, consola simulada |
| Arreglos | Cinco sliders 0–10 paso 0.5, barras, promedio y máximo |
| Playground | Integrar validador real existente; si falta, mostrar estado no conectado; nunca fingir ejecución |

Para ent: literal entero y rango documentado. Deci: literal decimal y límite aproximado, sin afirmar equivalencia al motor real. Wor: comillas dobles, sin saltos de línea y máximo 255 caracteres; lett: un carácter entre comillas simples; VF: verdadero/falso provisional. Distinguir patrones léxicos de restricciones semánticas. No presentar simuladores como comprobación real de programas.
