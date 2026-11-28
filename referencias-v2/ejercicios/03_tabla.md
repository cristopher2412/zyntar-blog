# Tabla de multiplicar
Nivel: Intermedio. Estado: pendiente de validación y ejecución.

## Objetivo y explicación
Leer entero; recorrer 1 a 10 (límite exclusivo por confirmar); multiplicar y mostrar cada producto.

## Código preliminar
```text
inicio
    ent numero;
    ent resultado;
    mostrar("Ingresa un numero:");
    leer(numero);
    para ent i en rongo(1, 11) {
        resultado = numero * i;
        mostrar(numero, " x ", i, " = ", resultado);
    }
fin
```

## Casos esperados (no ejecutados)
```json
[
  [
    7,
    [
      7,
      14,
      21,
      28,
      35,
      42,
      49,
      56,
      63,
      70
    ]
  ],
  [
    0,
    [
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0,
      0
    ]
  ]
]
```

Diagrama: ../diagramas/03_tabla.mmd. Comentarios y evidencia real pendientes.
