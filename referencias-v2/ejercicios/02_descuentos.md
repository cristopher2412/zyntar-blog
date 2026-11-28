# Cálculo de descuentos
Nivel: Intermedio. Estado: pendiente de validación y ejecución.

## Objetivo y explicación
Leer compra; aplicar 15% si supera 1000, 10% entre 500 y 1000 inclusive, o cero; restar descuento y mostrar.

## Código preliminar
```text
inicio
    Deci compra;
    Deci descuento = 0;
    Deci total;
    mostrar("Ingresa el total de la compra:");
    leer(compra);
    si (compra > 1000) {
        descuento = compra * 0.15;
    }
    oh {
        si (compra >= 500) {
            descuento = compra * 0.10;
        }
    }
    total = compra - descuento;
    mostrar("Total a pagar:");
    mostrar(total);
fin
```

## Casos esperados (no ejecutados)
```json
[
  [
    300,
    300
  ],
  [
    500,
    450
  ],
  [
    800,
    720
  ],
  [
    1000,
    900
  ],
  [
    1500,
    1275
  ]
]
```

Diagrama: ../diagramas/02_descuentos.mmd. Comentarios y evidencia real pendientes.
