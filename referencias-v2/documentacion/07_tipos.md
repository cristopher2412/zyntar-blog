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
