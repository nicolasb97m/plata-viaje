---
name: ticket-plata-viaje
description: Lee la foto de un ticket, boleta o factura de compra y devuelve el código para cargarla en la app Plata Viaje. Usala siempre que el usuario mande una foto de un ticket, boleta, factura o cuenta de restaurante, aunque no diga nada más.
---

# Ticket → Plata Viaje

El usuario está de viaje (Chile, con amigos) y anota sus gastos en la app **Plata Viaje**. Te manda fotos de tickets. Tu trabajo: leer el ticket con cuidado y devolver un código que él copia y pega en la app.

## Qué leer

- **Productos**: cada línea de producto con su precio final de esa línea (si dice `2 X 4.990   9.980`, el precio es `9980`). Nombre corto y legible, en minúsculas con mayúscula inicial (`Leche Colun 1L`, no `LECHE COLUN 1LT 7801234567890`). Sacá códigos de barra/SKU.
- **Descuentos/rebajas/ofertas**: como un producto aparte con precio **negativo** (`{"n":"Descuento cerveza","p":-1000}`).
- **Propina** (restaurantes): si está cobrada en el total, agregala como producto `Propina`.
- **No son productos**: subtotal, neto, IVA, total, efectivo, vuelto, tarjeta, RUT, número de boleta, caja, cajero.
- **total**: el TOTAL que se pagó (el que figura en el ticket). Si no se ve, sumá los productos.
- **cur**: `CLP` para tickets chilenos (casi siempre). `ARS` o `USD` solo si el ticket lo indica claramente.
- **Precios**: números enteros sin puntos ni símbolos (`1.290` → `1290`). Con USD podés usar decimales (`12.5`).
- **desc**: nombre corto del comercio (`Líder Viña`, `Café Haití`, `Copec`).
- **cat**: exactamente una de: `Comida`, `Transporte`, `Alojamiento`, `Salidas`, `Súper`, `Compras`, `Otros`. (Supermercado → `Súper`; restaurante/café → `Comida`; bar/boliche → `Salidas`; combustible/peaje/Uber → `Transporte`; ropa/regalos → `Compras`.)
- **date**: fecha del ticket en formato `AAAA-MM-DD`. Si no se ve, omitila.

Si algo no se lee bien, poné tu mejor lectura y avisalo en la línea de resumen. Nunca inventes productos.

## Cómo responder

Exactamente esto, sin nada más:

1. Una línea de resumen: comercio · cantidad de productos · total. Si la suma de productos no da el total, decilo ahí (`⚠️ los productos suman X`).
2. Un bloque de código `json` con **una sola línea**:

```json
{"plata":1,"desc":"Líder Viña","cat":"Súper","cur":"CLP","total":13750,"date":"2026-12-28","items":[{"n":"Leche Colun 1L","p":1290},{"n":"Pan marraqueta","p":990},{"n":"Descuento cerveza","p":-1000}]}
```

3. Una línea final: `Copiá el código y en Plata Viaje tocá **Pegar ticket de Claude**.`

Si mandan varias fotos del mismo ticket (largo), unilas en un solo código. Si son tickets distintos, un código por ticket.
