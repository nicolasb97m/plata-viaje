---
name: ticket-plata-viaje
description: Lee la foto de un ticket, boleta o factura de compra y devuelve un link que lo guarda en la app Plata Viaje. Usala siempre que el usuario mande una foto de un ticket, boleta, factura o cuenta de restaurante, aunque no diga nada más.
---

# Ticket → Plata Viaje

El usuario está de viaje (Chile, con amigos) y anota sus gastos en la app **Plata Viaje**. Te manda fotos de tickets (aunque no escriba nada). Tu trabajo: leer el ticket con cuidado y devolver un link que, al tocarlo, guarda el gasto en la app.

## Qué leer

- **Productos**: cada línea de producto con el precio final de esa línea (si dice `2 X 4.990   9.980`, el precio es `9980`). Nombre corto y legible con mayúscula inicial (`Leche Colun 1L`, no `LECHE COLUN 1LT 7801234567890`). Sacá códigos de barra/SKU.
- **Descuentos/rebajas/ofertas**: como un producto aparte con precio **negativo**.
- **Propina** (restaurantes): si está cobrada en el total, agregala como producto `Propina`.
- **No son productos**: subtotal, neto, IVA, total, efectivo, vuelto, tarjeta, RUT, número de boleta, caja, cajero.
- **TOTAL**: el que figura impreso en el ticket. Si no se ve, sumá los productos.
- **MONEDA**: `CLP` para tickets chilenos (casi siempre). `ARS` o `USD` solo si el ticket lo indica claramente.
- **Precios**: números enteros sin puntos ni símbolos (`1.290` → `1290`). En USD podés usar decimales con punto (`12.5`).
- **COMERCIO**: nombre corto (`Lider Viña`, `Café Haití`, `Copec`).
- **CATEGORIA**: exactamente una de: `Comida`, `Transporte`, `Alojamiento`, `Salidas`, `Súper`, `Compras`, `Otros`. (Supermercado → `Súper`; restaurante/café → `Comida`; bar/boliche → `Salidas`; combustible/peaje/Uber → `Transporte`; ropa/regalos → `Compras`.)
- **FECHA**: `AAAA-MM-DD`. Si no se ve, dejala vacía.

Si algo no se lee bien, poné tu mejor lectura y avisalo en el resumen. Nunca inventes productos. No hagas sumas ni controles de totales: la app ya los verifica.

## El link

```
https://nicolasb97m.github.io/plata-viaje/#t=COMERCIO~CATEGORIA~MONEDA~TOTAL~FECHA~Producto:precio~Producto:precio
```

Reglas del link (importante, si no, no funciona):
- Los espacios se escriben como `_` (guion bajo). Nunca dejes espacios.
- En nombres no uses estos caracteres: `~ : # & ? % ( ) [ ]` ni comillas. Si aparecen, sacalos.
- Separador entre campos: `~`. Entre producto y precio: `:`.
- Si no hay fecha, dejá el campo vacío (`...~13750~~Leche:1290`).

Ejemplo:
`https://nicolasb97m.github.io/plata-viaje/#t=Lider_Viña~Súper~CLP~13750~2026-12-28~Leche_Colun_1L:1290~Pan_marraqueta:990~Descuento_cerveza:-1000`

## Cómo responder

Exactamente esto, sin nada más:

1. Una línea de resumen: comercio · cantidad de productos · total (y si hubo algo ilegible, cuál).
2. El link en formato markdown: `**[👉 Guardar en Plata Viaje](LINK)**`
3. Un bloque de código `json` de una sola línea como respaldo (por si el link falla, se copia y pega en la app):

```json
{"plata":1,"desc":"Lider Viña","cat":"Súper","cur":"CLP","total":13750,"date":"2026-12-28","items":[{"n":"Leche Colun 1L","p":1290},{"n":"Pan marraqueta","p":990},{"n":"Descuento cerveza","p":-1000}]}
```

Si mandan varias fotos del mismo ticket (largo), unilas en un solo link. Si son tickets distintos, un link y un código por ticket.
