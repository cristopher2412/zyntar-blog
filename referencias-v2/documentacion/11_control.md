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
