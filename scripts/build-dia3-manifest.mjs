/**
 * Genera docs/data/dia-3-manifest.json desde docs/public/imagenes-apoyo/dia-3
 * Orden: mtime ascendente (captura más antigua primero).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dir = path.join(__dirname, "../docs/public/imagenes-apoyo/dia-3");
const outPath = path.join(__dirname, "../docs/data/dia-3-manifest.json");

const files = fs.readdirSync(dir).filter((f) => f.endsWith(".png"));
const withStat = files.map((f) => {
  const st = fs.statSync(path.join(dir, f));
  const d = st.mtime;
  const pad = (n) => String(n).padStart(2, "0");
  const created = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  return { file: f, m: st.mtimeMs, created };
});
withStat.sort((a, b) => a.m - b.m);

if (withStat.length !== 58) {
  console.error("Expected 58 PNG files, got", withStat.length);
  process.exit(1);
}

/** Títulos cortos para burbujas (misma longitud que withStat) */
const shortTitles = [
  "Día 3 — agenda",
  "Ofertas — misiones",
  "Portal empleo Web3",
  "Full Stack Web3",
  "Lead Hardhat",
  "Senior Rust / Stellar",
  "Auditor Solana Rust",
  "Alumnos protagonistas",
  "Antes / después",
  "Caso Sebas",
  "Caso Víctor Gracia",
  "Caso Laurent",
  "Caso Guille",
  "TFMs del máster",
  "TFM aceite oliva",
  "Sangre — portada",
  "HeroChain",
  "JewelChain",
  "Máster al detalle",
  "Folleto 60 ECTS",
  "Equipo Claudio / José",
  "Equipo Andrés / Alfredo",
  "Carrera y soporte",
  "Visión del máster",
  "Stack base (lenguajes)",
  "Stack web + IA",
  "C1 — EVM visión",
  "Módulo 1 — EVM",
  "Remix / Hardhat / Solidity",
  "Solidity temario",
  "Seguridad y ERCs",
  "P1 — firmas hash",
  "P2 — DAO",
  "P3 — e-commerce",
  "P4 — escrow",
  "P5 — hotel + IA",
  "C2 — Solana / Cosmos",
  "C2 — enfoque práctico",
  "Rust — módulos 6-7",
  "P6 — API Rocket",
  "P7 — swap SPL",
  "P8 — bonos deuda",
  "P9 — subastas",
  "P10 — digital twins",
  "TFM opción Ethereum",
  "TFM opción Solana",
  "C1 — 4,5 meses",
  "C2 — 4,5 meses",
  "Equipo completo",
  "C1 + bootcamp",
  "Precios bootcamps",
  "Valor ~10k",
  "Condiciones evento",
  "Precio especial",
  "IA para devs",
  "Plan de carrera",
  "CC Innovation",
  "Acceso vitalicio",
];

const summaries = [
  "Tercer día de la formación: salidas laborales reales, proyectos de la comunidad CodeCrypto y hoja de ruta profesional validada por la trayectoria del programa. Cita sobre IA que cambia reglas y blockchain como base para construir con más transparencia.",
  "Bloque Salidas profesionales: tres misiones — mostrar oportunidades concretas, activar visión estratégica para posicionarse y actualizar conocimiento de forma ordenada, y enfatizar que Web2 sigue siendo base mientras se suma Web3. Frase clave: aprender Web3 no es «cambiar de trabajo» sino asegurar que el trabajo siga existiendo en los próximos años.",
  "Ejemplo de mercado: portal tipo WEB3 IS con decenas de miles de ofertas y miles de proyectos, filtrable por remoto, salario y habilidades. Nube de etiquetas con lenguajes (Solidity, Rust, Go…), ecosistemas (Ethereum, Solana, Polygon), herramientas (Hardhat, OpenZeppelin), roles (full stack, DevOps, seguridad) y verticales (DeFi, NFT, DAO, DevRel). Complemento: el mercado Web3 es remoto pero competitivo y exige nicho claro.",
  "Perfil Full Stack Web3 Developer: rango salarial y experiencia típicos en ofertas internacionales; hexágonos Web2 (React, Node, TS, Docker/K8s) más Web3 Ethereum (Solidity, ethers, Foundry, Chainlink, NFT, DAO, ZK). Texto de oferta tipo: liderazgo técnico, traducción negocio–ingeniería, APIs y cultura remota.",
  "Rol Ethereum Hardhat Lead: salario alto, remoto y enfoque en liderar el ecosistema de tooling de Hardhat (compilación, despliegue, pruebas). Base Web2: Node y TypeScript. Web3: Solidity, EVM, ethers/Web3.js, Foundry, OpenZeppelin, Chainlink, IPFS. Para estudiar: importancia de Hardhat/Foundry en el pipeline profesional EVM.",
  "Oferta Senior Software Engineer Rust (ej. Stellar): Rust + backend tradicional + exposición a contratos en varias cadenas. Comparativa visual Web2 + Web3: SQL/Node/JS/TS más Anchor, CosmWasm, Cosmos, Solana, Polkadot. Complemento: Stellar es red diferente a EVM; contrastar con perfil solo Solidity.",
  "Perfil Solana Rust Auditor: seguridad, revisión de código, herramientas open source, mentalidad DeFi; experiencia en Rust y sistemas backend. Hexágonos Web2 (SQL, Node, Docker, K8s) y Web3 (Rust, Solana, Cosmos, etc.). Complemento: auditoría es carrera de alta demanda con requisitos fuertes en seguridad y criptografía aplicada.",
  "Mensaje institucional: los alumnos son protagonistas del salto profesional hacia blockchain, Web3 e IA; refuerza enfoque práctico y de carrera para perfiles técnicos.",
  "Transición a casos: misiones de mostrar transformaciones concretas y valor tras el máster; cita de formarse rodeado de referentes para acelerar la carrera.",
  "Caso Sebas: antes objetivo mudarse a Dubai sin analizar impacto familiar; después foco local, marca personal con contenido, promoción a Blockchain Leader en sector joyería y mejora salarial. Evidencia en chat: utilidad creciente del blockchain en la empresa.",
  "Caso Víctor Gracia: búsqueda de proyecto y motivación; formación práctica con proyectos simulados; en ~6 meses rol de Technical Leader; presencia en YouTube y web con foco en desarrollo blockchain y React.",
  "Caso Laurent: 20 años en seguros; veía blockchain como impacto sectorial; formación y uso de Hyperledger Fabric para proyectos; evento networking París (blockchain y seguros). Complemento: Fabric encaja en redes permisionadas y reguladas.",
  "Caso Guille: objetivo trabajar en EE. UU.; fricción legal; pivot a empresas estadounidenses con base en Europa; optimización LinkedIn/GitHub; contrato en Crossmint (infra Web3), primer FE del equipo con visión fullstack JavaScript.",
  "Puente a demos: proyectos fin de máster en Ingeniería de Sistemas Blockchain e IA presentados por alumnos.",
  "Proyecto fin de máster: trazabilidad del aceite de oliva — landing que explica el viaje del producto con blockchain (cadena de suministro y confianza al consumidor).",
  "Proyecto tokenización de derivados de sangre — título Trazabilidad de la sangre; contexto sanitario y cadena de custodia.",
  "Plataforma HeroChain: trazabilidad en salud con blockchain; propuesta de valor (escalable, flexible, segura, personalizable); socio de confianza para rastrear donaciones. Complemento: combinar registro inmutable con privacidad (normativa médica y posibles pruebas de conocimiento cero en diseños reales).",
  "Proyecto JewelChain: joyería y metales preciosos; README con etapas mina–fábrica–tienda–cliente; eventos en smart contracts; demo pública en Vercel. Nota: no copiar en apuntes claves privadas de demo; usar solo cuentas de prueba locales con precaución.",
  "Presentación del máster en ingeniería de sistemas blockchain e IA «al detalle» — estructura académica profunda frente a introductorio.",
  "Folleto del máster: título oficial, arquitecturas Web2 + Web3 + IA aplicadas a sistemas reales; comunidad hispanohablante; carga lectiva 10–15 h/semana; titulación universitaria europea (60 ECTS); duración nueve meses; logos React, Node, Ethereum, Solidity, Rust, Solana, MCP, MetaMask, IA.",
  "Equipo docente (1): Claudio Briceño — dirección y CEO; telecom + máster software + blockchain; arquitecturas distribuidas, APIs, sistemas híbridos Web2/Web3/IA. José Viejo — dirección académica; 45+ años; EVM y no-EVM, buenas prácticas y modelos mentales de sistemas distribuidos.",
  "Equipo docente (2): Andrés León — lead técnico avanzado e innovación; DeFi, DAOs, trazabilidad, identidad, blockchain+IA; proyectos fin de máster. Alfredo Bravo — especialista Solidity/EVM; Foundry, Hardhat, contratos robustos en producción.",
  "Equipo docente (3): Lindsey Walker — plan de carrera, LinkedIn, marca personal y GitHub estratégico. María José Rabellino — soporte técnico y acompañamiento; ex alumna; ingeniería y experiencia en administración pública.",
  "Documento de visión del máster: pasar de desarrollador Web2 a diseñador de sistemas híbridos Web2+Web3+IA listos para producción; seis aplicaciones (tokenización, trazabilidad, identidad, DAOs, DeFi, IA+blockchain); Solidity, Rust, Foundry, Hardhat; agentes de IA que interactúan con contratos.",
  "Diapositiva «tecnologías y skills»: lenguajes y ecosistemas (Solidity, Rust, TS, Node, Ethereum, Solana, Cosmos); tooling EVM (Remix, Hardhat, Foundry, OpenZeppelin, ethers, MetaMask, Chainlink); no-EVM (Cosmos SDK, Anchor, Solana).",
  "Segunda parte del stack: frontend Web2 (React, Next, Tailwind, Rocket, Node); datos y DevOps (Vitest, Docker); IA (Claude, Vercel AI SDK, MCP, Web3.js, JSON-RPC). Nota inferior: proyectos reales en tokenización, trazabilidad, identidad, DAOs, DeFi e integraciones IA–blockchain.",
  "Cuatrimestre 1 — redes de primera generación (EVM): Ethereum, Solidity y smart contracts; enfoque práctico; dApps alineadas a los seis casos de uso; seguridad desde el inicio; módulo avanzado con IA y proyecto HotelRooms con agente.",
  "Módulo 1 — EVM: diseño y desarrollo de contratos; inmersión en ejecución, gas, transacciones; Solidity y estándares ERC-20/721/1155; Foundry/Hardhat; seguridad y despliegue con buenas prácticas.",
  "Temario Módulo 1 (conceptos): Ethereum, historia, redes, clientes, criptografía, wallets deterministas vs no, transacciones, contratos, tokens, oráculos y Node/web3.js.",
  "Módulos 2 y 3: Remix (IDE web) y Hardhat (scripts, redes locales); introducción a Solidity, compilador, ABI, versiones, herencia; Solidity básico/intermedio/avanzado (msg.sender, block, address, OZ, dApp híbrida, DeFi).",
  "Continuación temario Solidity avanzado: seguridad (reentrancy, antipatrones), gas, testing; Foundry (Forge, Anvil, fuzzing); estándares ERC-20, ERC-721, ERC-1155 con proyectos serios más allá del coleccionismo.",
  "Proyecto 1 — Firma de hashes: certificación documental on-chain; Solidity + Foundry + Next + TS + Anvil; registrar, verificar integridad y auditoría de quién y cuándo. Complemento: hash + firma es patrón base de identidad y trazabilidad.",
  "Proyecto 2 — DAO y utility token: gobernanza con votación programada; token de poder; governance; meta-transacciones EIP-2771; frontend Next 15 con relayer y daemon; aprendizajes DAO y tokenización.",
  "Proyecto 3 — e-commerce Web3: stablecoin ERC-20, on-ramp con pasarela tradicional, pasarela de pagos; contratos para empresas, productos, carritos, facturación; dos apps Next (admin y tienda).",
  "Proyecto 4 — escrow DeFi: intercambio seguro de ERC-20 con contrato como tercero de confianza programable; Foundry + Next 14 + MetaMask; riesgo, confianza y liquidación condicional.",
  "Proyecto 5 — Hotel Rooms: reservas con NFT ERC-721, estados de habitación, agente conversacional con MCP (Claude), Next 15, MetaMask, registro híbrido SQLite + hash en cadena. Complemento: mismo hilo que la demo del día 2.",
  "Cuatrimestre 2 — Solana, Cosmos y contratos en Rust: alto rendimiento, Docker, VS Code; proyectos completos en Cosmos y Solana; tokenización, trazabilidad, DeFi, automatización.",
  "Segunda parte cuatrimestre 2: especialización Cosmos SDK y SPL; salir del solo-EVM; integración con modelos de IA para análisis y orquestación.",
  "Módulos 6-7: instalación Rust, VS Code, proyectos bin/lib, workspaces, Docker; tipos, flujo, ownership, Option/Result, etc. Base para programas on-chain.",
  "Proyecto 6 — APIs con Rust y Rocket: backend REST para integraciones Web3; JSON, formularios, rutas; cimiento para conectar lógica off-chain con contratos y wallets.",
  "Proyecto 7 — token swap en Solana: DeFi con Anchor; intercambio SPL; pools, comisiones, slippage; liquidez en red de alto rendimiento.",
  "Proyecto 8 — bonos deuda en Solana: SPL para stable y bonos; emisión, compra, liquidación y trazabilidad financiera programable.",
  "Proyecto 9 — subastas en Solana: lógica de puja y cierre en programa Anchor; PDAs; frontend Next/React con Phantom; mecanismos de mercado transparentes.",
  "Proyecto 10 — Digital Twins marketplace: NFT SPL para activos industriales; agente MCP para consultas y mantenimiento; PDA; Node + MCP; Next 15 + Phantom. Complemento: gemelo digital + cadena = auditoría de activos físicos.",
  "Trabajo fin de máster opción 1: Ethereum — tokenización o trazabilidad con agentes IA/MCP sobre contratos; Solidity + Foundry; Next; dos sprints; portfolio profesional.",
  "Trabajo fin de máster opción 2: Solana — Rust + Anchor; programas, PDAs; agente que prepara instrucciones; Next + Phantom; mismo espíritu de proyecto híbrido en ecosistema no-EVM.",
  "Resumen visual cuatrimestre 1: 4,5 meses Web3 Solidity EVM; práctica técnica; proyectos con IA; proyecto final CCT1 + IA; iconos Hardhat, Foundry, Ethereum, Solidity, ethers, OZ, Chainlink, NFT, DAO.",
  "Resumen visual cuatrimestre 2: 4,5 meses Web3 Rust; proyectos + IA; proyecto final CCT2 + IA; Next, Tailwind, Rocket, rusqlite, CosmWasm, Cosmos, Solana, Docker, Rust.",
  "Equipo docente y colaboradores en una sola lámina: roles y fotos; refuerzo de estructura organizativa del programa.",
  "Lámina cuatrimestre 1 con pregunta de mercado: cuánto vale un bootcamp Solidity (referencia comercial del sector, no precio del curso).",
  "Comparativa de referencia de mercado: bootcamps Solidity y Rust, módulo blockchain+IA; cifras orientativas en dólares. Tratar como ilustración del valor de mercado, no como precio oficial del máster.",
  "Desglose de valor acumulado de componentes (bootcamps + IA) frente a precio del máster; argumento de paquete integrado. Cifras de la diapositiva son orientativas.",
  "Mensaje de condiciones especiales para quienes siguen el evento hasta el final; transición comercial manteniendo foco técnico en el resto de apuntes.",
  "Precio especial del máster en el evento (cifra en la diapositiva), con opciones de financiación; logos Ethereum, Rust, Solidity, Node, React, MetaMask, MCP, IA.",
  "Módulo IA para desarrollo profesional: editores con IA (Cursor, Copilot), prompts eficientes; aviso de que sigue siendo imprescindible dominar lenguaje, algoritmos y comunicación. Complemento: IA acelera pero no sustituye criterio ni seguridad.",
  "Plan de carrera: módulos de desarrollo personal, marca personal, OKRs, búsqueda laboral, valores ética y liderazgo; GitHub y LinkedIn; cita sobre la importancia de la visibilidad además del stack.",
  "CodeCrypto Innovation: contenido alineado con la industria actual (L2, EVM, Solana, Cosmos, agentes IA, herramientas de test y despliegue); evitar teoría desactualizada.",
  "Cierre: acceso vitalicio al contenido y actualizaciones futuras; beneficio relevante en un campo que cambia rápido (EVM, L2, IA, normativa).",
];

const sectionDefs = [
  { id: "apertura", label: "Apertura y empleo", indices: [0, 1, 2, 3, 4, 5, 6] },
  { id: "casos", label: "Casos de alumnos", indices: [7, 8, 9, 10, 11, 12] },
  { id: "tfm-demos", label: "TFM — demos", indices: [13, 14, 15, 16, 17] },
  { id: "master", label: "Máster: programa y equipo", indices: [18, 19, 20, 21, 22, 23, 24, 25] },
  { id: "c1-evm", label: "C1 EVM: módulos y proyectos", indices: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35] },
  { id: "c2-rust", label: "C2 Rust: módulos y proyectos", indices: [36, 37, 38, 39, 40, 41, 42, 43] },
  { id: "tfm-opciones", label: "TFM y resumen C1/C2", indices: [44, 45, 46, 47] },
  { id: "cierre", label: "Equipo, valor y cierre", indices: [48, 49, 50, 51, 52, 53, 54, 55, 56, 57] },
];

let num = 0;
const sections = sectionDefs.map((def) => ({
  id: def.id,
  label: def.label,
  slides: def.indices.map((i) => {
    num += 1;
    const item = withStat[i];
    return {
      id: `d3-${String(num).padStart(2, "0")}`,
      file: item.file,
      src: "/imagenes-apoyo/dia-3/" + encodeURIComponent(item.file),
      title: shortTitles[i],
      created: item.created,
      summary: summaries[i],
    };
  }),
}));

const out = {
  title: "Día 3 — Hilo conductor (capturas antiguas → recientes)",
  sections,
};

fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + "\n", "utf8");
console.log("Wrote", outPath, "slides:", num);
