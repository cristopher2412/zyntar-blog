# Vector de calificaciones
Nivel: Avanzado. Estado: pendiente de validación y ejecución.

## Objetivo y explicación
Leer cinco valores; iniciar mayor con el primero; acumular y comparar; dividir suma entre cinco; mostrar promedio y máximo.

## Código preliminar
```text
inicio
    Deci calificaciones[5];
    Deci suma = 0;
    Deci promedio;
    Deci mayor;
    para ent i en rongo(0, 5) {
        mostrar("Ingresa una calificacion:");
        leer(calificaciones[i]);
    }
    mayor = calificaciones[0];
    para ent i en rongo(0, 5) {
        suma += calificaciones[i];
        si (calificaciones[i] > mayor) {
            mayor = calificaciones[i];
        }
    }
    promedio = suma / 5;
    mostrar("Promedio del grupo:");
    mostrar(promedio);
    mostrar("Calificacion mas alta:");
    mostrar(mayor);
fin
```

## Casos esperados (no ejecutados)
```json
[
  [
    [
      8.5,
      9,
      7.5,
      10,
      9.5
    ],
    {
      "promedio": 8.9,
      "mayor": 10
    }
  ],
  [
    [
      0,
      0,
      0,
      0,
      0
    ],
    {
      "promedio": 0,
      "mayor": 0
    }
  ]
]
```

Diagrama: ../diagramas/04_vector.mmd. Comentarios y evidencia real pendientes.
