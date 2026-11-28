# Suma de dos números
Nivel: Básico. Estado: pendiente de validación y ejecución.

## Objetivo y explicación
Declarar tres enteros; leer ambos valores; sumar; mostrar resultado.

## Código preliminar
```text
inicio
    ent valorUno;
    ent valorDos;
    ent sumaTotal;
    mostrar("Ingresa el primer numero:");
    leer(valorUno);
    mostrar("Ingresa el segundo numero:");
    leer(valorDos);
    sumaTotal = valorUno + valorDos;
    mostrar("El resultado es:");
    mostrar(sumaTotal);
fin
```

## Casos esperados (no ejecutados)
```json
[
  [
    [
      10,
      20
    ],
    30
  ],
  [
    [
      50,
      25
    ],
    75
  ],
  [
    [
      0,
      8
    ],
    8
  ],
  [
    [
      -5,
      10
    ],
    5
  ]
]
```

Diagrama: ../diagramas/01_suma.mmd. Comentarios y evidencia real pendientes.
