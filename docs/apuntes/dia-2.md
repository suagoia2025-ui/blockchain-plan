---
title: Día 2 — Web3, casos de uso y stack técnico
---

# Día 2 — Web3, casos de uso y stack técnico

Sesión **Blockchain & IA · Web3 especial perfiles técnicos** (CodeCrypto). Este día conecta el **porqué** del día 1 con el **cómo**: casos reales (problema centralizado → solución on-chain), **stack** EVM vs no-EVM, y una **demo** tipo «booking descentralizado» con **IA como capa de interacción** y **cadena como registro de responsabilidad**.

Abajo tienes el **visor** con pestañas y burbujas: las imágenes se muestran **de la captura más antigua a la más reciente** (orden derivado del sistema de archivos). Los textos bajo cada imagen describen **solo el tema** de la diapositiva, no fechas ni nombres de archivo.

<ClientOnly>
  <Dia2Board />
</ClientOnly>

## Cómo estudiar este día

1. Recorre primero el visor por **pestaña** para ver el arco: marco → casos → stack → demo → IA + cadena → cierre.
2. En cada pestaña, usa las **burbujas** para no perder el hilo dentro del mismo bloque.
3. Lee las secciones siguientes como **mapa conceptual** y repaso: están ampliadas con contexto técnico para que puedas preparar entrevistas o laboratorio.

## 1. Contexto y marco

**Idea clave:** la transición natural del desarrollador no es «dejar Web2», sino **ampliar** hacia Web3; la IA es herramienta que hay que dominar, y la cadena aporta **reglas auditables** cuando la IA actúa como caja negra.

- **IA “aislada” vs IA + blockchain:** sin cadena, el modelo puede ser opaco y poco trazable; con cadena, las reglas y los hechos relevantes pueden quedar **registrados y verificables** (complemento al día 1).
- **Alianza académica:** la colaboración CodeCrypto–UEMC enmarca la sesión como **actualización técnica** formal, no solo charla informal.

## 2. Casos sectoriales (plantilla problema / solución)

En casi todos los verticales se repite la misma **plantilla pedagógica**:

| Enfoque | Qué falla | Qué aporta Web3 |
| --- | --- | --- |
| **ONG / ayuda** | Donaciones opacas, intermediarios | Contratos y trazabilidad de fondos (ej. AidChain como referencia de transparencia) |
| **Salud / implantes** | Papel, hospitales aislados | «Pasaporte» digital del implante, historial compartible con permisos |
| **Automoción** | ITV online pero vida útil «invisible» | Libro de mantenimiento compartido; vínculo fabricante–propietario; retiradas |
| **Alimentación** | Papel, silos, sostenibilidad dudosa | Cadena digital de actores, menos fricción administrativa |
| **Energía** | Monopolio / poca flexibilidad | Microrred, medición fina, **valoración de excedentes** con contratos (precedentes P2P) |
| **Videojuegos** | Cuenta y objetos «del editor» | Propiedad de activos vía estándares (p. ej. **ERC-721**) en L1/L2 |

**Para estudiar:** memoriza la plantilla «**centralización → coste de confianza → descentralización con reglas explícitas**» y enlázala con el tipo de dato (pagos, identidad, trazas, activos).

## 3. Stack Web3 y redes

### Lenguajes

- **Solidity:** contratos en **EVM** (Ethereum, L2 tipo Base/Arbitrum/Polygon, etc.).
- **Rust:** rendimiento y ecosistemas **no-EVM** (p. ej. Solana, Cosmos con CosmWasm, otros runtimes).

**Puente desde Web2:** quien viene de **JavaScript** suele encontrar curva similar a **Solidity**; quien viene de **C++** o sistemas, a **Rust** (con la salvedad de que Rust es mucho más amplio que «solo» contratos).

### Cómo leer el ranking de redes

Los números del curso son **orientativos** de actividad de desarrolladores: sirven para **ordenar prioridades** (profundizar en EVM vs apostar por no-EVM), no como verdad absoluta (los conteos cambian con el tiempo y la metodología).

**Nota:** en Bitcoin el desarrollo nativo no es Solidity; si una tabla mezcla capas **EVM** o sidechains con Bitcoin, interprétalo como **ecosistema** o capa compatibles, no como script Bitcoin tradicional.

### Dos familias de stack (1ª y 2ª generación en la clase)

- **EVM (1ª gen en la diapositiva):** Solidity, **Hardhat / Foundry**, **OpenZeppelin**, **ethers.js** o **viem**, **Chainlink** (óracles), estándares **ERC-20 / ERC-721**, **Remix** para prototipos.
- **No-EVM (2ª gen):** **Solana**, **Cosmos**, **CosmWasm**, **Rust**, frontend moderno (**Next.js**, **Tailwind**), herramientas Rust adicionales según proyecto.

## 4. Demo: hotel tokenizado y arquitectura

### Concepto de negocio

- **Habitación como NFT:** el token representa **derecho de reserva y acceso** en una ventana de tiempo; la lógica vive en **contratos**, no en un panel opaco.
- **Identidad digital (DID):** validar acceso o credenciales sin exponer toda la identidad (línea DID del curso).

### Arquitectura (visión de la demo)

- **Frontend:** React/TypeScript, módulos de identidad, marketplace, **RainbowKit → wagmi → viem** (flujo habitual en 2025–2026).
- **Nodo / cadena:** cliente tipo **Hyperledger Besu** (Ethereum empresarial), despliegue con toolchain tipo **Foundry**, contratos en **Solidity**; almacenamiento **off-chain** (p. ej. MongoDB) para lo que no debe gravar gas innecesario.
- **Capa IA:** chat conversacional, agente en **Node** (Express + WebSocket), integración con **MCP** (servidores de contexto para hotel, wallet, UI); modelos **LLM** como capa de **intención → transacción**.

### Dos roles de la IA (muy examinable)

1. **IA como frontend de Web3:** el usuario habla en natural; el agente prepara y **firma** operaciones (o guía al usuario en la firma).
2. **Blockchain como responsabilidad de la IA:** registrar **quién pidió qué**, cómo se interpretó, y qué **tx** se ejecutó; trazabilidad e **imposibilidad práctica de reescribir el historial** sin consenso.

## 5. Stack 2026 (resumen para plan personal)

La diapositiva final propone un **ingeniero híbrido**: Web2 (Next, React, TypeScript, Node, bases de datos), Web3 (EVM + opcional Solana/Cosmos), IA aplicada (**Claude**, **MCP**, **RAG**, agentes) y **DevOps** (GitHub, Docker, tests, testnets). No hace falta dominarlo todo a la vez: elige **un eje** (EVM o Solana) y **un** proyecto full-stack.

## 6. Anticipo del día 3

El cierre apunta a **salidas laborales**, **proyectos de alumnos** y **roadmap 2026** validado por la comunidad CodeCrypto: lleva allí las preguntas abiertas de este día (Besu vs red pública, MCP en producción, límites de oráculos, etc.).

---

## Notas rápidas (rellena en clase)

<CollapsibleExample title="Checklist del laboratorio (día 2)" :bubble="true">

1. Red o cliente usado (Besu, testnet, anvil, etc.)
2. Contratos tocados (`Hotel.sol`, `Utils.sol`, factory…) y dirección en explorador
3. Herramientas de wallet (MetaMask) y red configurada
4. Comandos reproducibles (deploy, tests, `npm`/`pnpm` scripts)
5. Dudas para el día 3 (empleo, portfolio, roadmap)

</CollapsibleExample>
