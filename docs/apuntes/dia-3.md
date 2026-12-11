---
title: Día 3 — Salidas laborales, proyectos y máster
---

# Día 3 — Salidas laborales, proyectos y máster

Última jornada del curso intensivo **Blockchain & IA · Web3 especial perfiles técnicos** (CodeCrypto): **mercado laboral Web3**, **transformaciones reales de alumnos**, **demos de proyectos fin de máster**, desglose del **Máster en Ingeniería de Sistemas Blockchain & IA** (módulos EVM y Rust, proyectos guiados, TFMs) y cierre con **valor formativo**, **IA para desarrolladores** y **plan de carrera**.

Abajo tienes el **visor con pestañas y burbujas**: el orden de las imágenes sigue la **secuencia de la clase** (capturas de la más antigua a la más reciente). Cada pie describe **solo el contenido** de la diapositiva.

<ClientOnly>
  <Dia3Board />
</ClientOnly>

## Cómo usar este día para estudiar

1. Recorre las **pestañas** en orden: empleo → casos → demos TFM → programa del máster → cuatrimestre 1 (EVM) → cuatrimestre 2 (Rust) → opciones de TFM → cierre comercial y de carrera.
2. Dentro de cada pestaña, las **burbujas** recorren las diapositivas del bloque sin perderte.
3. En los desplegables siguientes tienes **ideas para repasar** y enlaces conceptuales con los días 1 y 2.

## 1. Mercado laboral Web3

**Idea central:** no se trata de «tirar» el stack Web2, sino de **añadir** capa Web3 (y herramientas de IA) donde el mercado paga más y la oferta de perfiles cualificados es más baja que en desarrollo web genérico.

- Los portales de **ofertas agregadas** (miles de roles, muchos **remotos**) sirven para ver **tags** reales: Solidity, Rust, EVM, L2, ZK, Hardhat, OpenZeppelin, DevRel, seguridad, etc.
- Los perfiles de ejemplo (**Full Stack Web3**, **lead de tooling** tipo Hardhat, **Rust** en redes tipo Stellar/Solana, **auditoría**) muestran **Web2 + Web3** en el mismo CV: Node/TS + Solidity/EVM + herramientas de despliegue y oráculos.
- **Complemento:** revisa la diferencia entre **auditor** (threat model, reentrancy, económica del protocolo) y **desarrollador de producto** (features, integración).

<CollapsibleExample title="Recordatorios para el mercado laboral" :bubble="true">

- Elige un **eje** (EVM vs Solana/Cosmos) antes de dispersarte.
- Mantén **GitHub** y **LinkedIn** alineados con ese eje (proyectos demo > lista de cursos).
- Las cifras salariales de las slides son **referencias de mercado**; negocio final depende de empresa, país y seniority.

</CollapsibleExample>

## 2. Casos de alumnos (patrones)

Los casos ilustran **estrategia** más que «solo estudiar más»:

| Patrón | Ejemplo |
| --- | --- |
| **Liderazgo interno** | Blockchain en empresa tradicional (p. ej. joyería) con promoción a rol de liderazgo. |
| **Marca y contenido** | Canal y web; **Technical Leader** tras formación práctica intensa. |
| **Sector regulado + permisionadas** | Seguros + **Hyperledger Fabric** (red con permiso, casos enterprise). |
| **Pivot geográfico** | Objetivo EE. UU. → empresa US con base en Europa; **Crossmint** y stack JS. |

**Complemento:** *Fabric* encaja en **cadena de consorcio**; *Ethereum público* en **composición DeFi y NFTs**. No son intercambiables sin cambiar requisitos de compliance.

## 3. Demos de proyectos fin de máster

- **Trazabilidad aceite de oliva:** cadena de suministro y confianza al consumidor.
- **Sangre / derivados (HeroChain):** trazabilidad sanitaria; en producción real habría que cruzar **GDPR**, **HL7/FHIR** off-chain y **pruebas de conocimiento cero** para datos sensibles.
- **JewelChain:** etapas de suministro; demo en **Vercel**; README con roles de prueba — **no publiques claves privadas** en repositorios abiertos; solo entornos locales descartables.

## 4. Máster: visión y stack

El programa se presenta como **ingeniería de sistemas híbridos** Web2 + Web3 + IA (9 meses, 60 ECTS en el folleto, **10–15 h/semana**), con **tres líneas** de trabajo: Solidity/EVM, Rust/Solana/Cosmos, e **IA** (MCP, agentes, herramientas tipo Cursor).

**Equipo docente:** dirección y arquitectura (Web2/Web3/IA), liderazgo técnico avanzado, especialista EVM, y **carrera + soporte** (LinkedIn/GitHub y acompañamiento).

<CollapsibleExample title="Mapa mental de tecnologías del máster" :bubble="true">

- **EVM:** Solidity, Foundry, Hardhat, OZ, ethers, Chainlink, estándares ERC.
- **No-EVM:** Rust, Anchor, SPL, Cosmos/CosmWasm, CosmWasm.
- **Web:** React, Next, Tailwind, Node, Rocket, rusqlite, Docker.
- **IA:** Claude, MCP, Vercel AI SDK, integración con contratos o programas.

</CollapsibleExample>

## 5. Cuatrimestre 1 — Ethereum / EVM

**Contenido:** de **EVM y Solidity** a **Foundry**, **seguridad** (reentrancy, gas, fuzz), **ERC-20 / 721 / 1155**, y **proyectos** progresivos:

1. **Firmas de hashes** — prueba de integridad documental.
2. **DAO + utility token** — gobernanza; **EIP-2771** meta-txs (relayer).
3. **E-commerce** — stablecoin **ERC-20**, on-ramp, **dos apps** Next (admin + tienda).
4. **Escrow** — DeFi de depósito en garantía con **ERC-20**.
5. **Hotel Rooms** — NFT **ERC-721**, estado de habitación, **MCP + agente** (continuidad con la demo del día 2).

## 6. Cuatrimestre 2 — Solana / Cosmos / Rust

**Contenido:** **Rust** desde cero hasta **Anchor**, **SPL**, **PDAs**; proyectos **API Rocket**, **swap**, **bonos de deuda**, **subastas**, **digital twins** (NFT industriales + agente MCP).

**TFM:** opción **Ethereum** (Solidity + Foundry + agente) u opción **Solana** (Rust + Anchor + agente); ambos con **Next** y wallet.

## 7. Valor formativo y cierre

Las láminas de **precios de bootcamps** y **valor agregado** son **argumentos comerciales**; úsalos como referencia del coste de formación especializada, no como garantía de salario. El cierre insiste en **acceso vitalicio** a actualizaciones (relevante en Web3 porque el stack cambia rápido).

**IA para desarrolladores:** Cursor/Copilot y prompts eficientes; **sigue siendo obligatorio** dominar fundamentos (lenguaje, algoritmos, seguridad).

**Plan de carrera:** módulos blandos (marca personal, OKRs, búsqueda laboral, ética); mensaje: **visibilidad** + stack técnico.

**CodeCrypto Innovation:** alinear currículo con **L2, EVM, Solana, Cosmos, agentes IA** y herramientas de test/despliegue actuales.

---

## Notas rápidas (rellena tú)

<CollapsibleExample title="Checklist post–día 3" :bubble="true">

1. Qué perfil laboral priorizas (EVM, Rust/Solana, seguridad, full stack).
2. Un proyecto de portfolio que quieras cerrar en 4–8 semanas.
3. Dudas abiertas para el máster o para comunidad (Discord, foro, etc.).
4. Si aplica: **no** subir claves de demo a Git público.

</CollapsibleExample>
