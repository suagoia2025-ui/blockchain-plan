---
title: Temas pendientes
---

# Temas pendientes

Espacio para **anotar dudas** que surjan en clase o en lecturas y **volverlas** cuando tengas tiempo. Marca las casillas cuando cierres cada tema.

## Pendientes visibles

- [ ] Investigar lenguajes de programación **Solidity** y **Rust**.
- [ ] Investigar **corrección de vulnerabilidades** (ciclo de vida: detección, divulgación responsable, parches en contratos o nodos, actualizaciones de dependencias, lecciones de incidentes públicos en Web3).

---

## Blockchains permisionadas (*permissioned*)

En clase comentaron las redes **permisionadas** (en español suele decirse *con permiso* o *permisionadas*). Resumen alineado con la literatura general:

### Qué son

Una blockchain **permisionada** es una red distribuida en la que **no cualquiera** puede unirse: el **acceso** (lectura, escritura y/o validación) está **restringido** a participantes **autorizados** por un administrador, consorcio o reglas de membresía. Solo los nodos o actores permitidos participan en el consenso y en la validación de bloques.

Las redes **sin permiso** (*permissionless*), como Bitcoin o Ethereum en su forma pública, son **abiertas**: cualquiera puede usar la red y, según el protocolo, participar en la validación sin una invitación previa.

### Contraste habitual (no es dogma)

| Aspecto | Permisionada | Sin permiso (*permissionless*) |
|--------|----------------|----------------------------------|
| Acceso | Invitación / lista permitida | Abierto a quien cumpla el protocolo |
| Validación | Suele limitarse a nodos conocidos | Participación abierta (según reglas) |
| Privacidad | Puede ser mayor y configurable | Suelen ser más transparentes en cadena |
| Gobernanza | Más centralizada o de consorcio | Más orientada a descentralización abierta |
| Casos típicos | Empresa, cadena de suministro, consorcios | Criptomonedas públicas, DAOs abiertas |

### Ejemplos citados en divulgación

- **Hyperledger Fabric** y otros marcos empresariales suelen usarse para redes **con permiso** (p. ej. trazabilidad interna).
- **Bitcoin / Ethereum (capa pública)** suelen tomarse como referencia de **sin permiso**.

### Lecturas (revisión externa)

- [Binance Academy — Blockchains con permiso y sin permiso](https://academy.binance.com/es/articles/what-are-permissioned-and-permissionless-blockchains)
- [Tangem — Glosario: blockchain permisionada](https://tangem.com/es/glossary/permissioned-blockchain)

### Mis notas para cerrar (rellena)

- [ ] ¿Qué dijo exactamente el instructor sobre **permisionadas** vs **públicas** en el curso?
- [ ] ¿Qué **caso de uso** dieron (empresa, consorcio, sector)?
- [ ] ¿Mencionaron **Hyperledger**, **Corda**, **Quorum** u otra herramienta?

<CollapsibleExample title="Borrador libre (amplía aquí)" :bubble="true">

Escribe frases sueltas, enlaces o preguntas para el día 2.

</CollapsibleExample>

---

## Otras preguntas abiertas

Usa la lista como **inbox**: añade líneas con `- [ ]` y quítelas cuando las resuelvas.

- [ ] *(añade el siguiente tema pendiente)*

---

## Cómo usar este módulo

1. Cuando aparezca un término en clase (como **permisionadas**), abre esta página y **completa** la sección o añade un **nuevo encabezado** `##` con el tema.
2. Si el tema es largo, crea un archivo nuevo en `docs/apuntes/` y enlázalo desde aquí.
3. Para priorizar, usa solo la lista de **casillas** de arriba y mueve lo resuelto a tus apuntes del día correspondiente.
