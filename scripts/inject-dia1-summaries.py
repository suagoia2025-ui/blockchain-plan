#!/usr/bin/env python3
"""Añade el campo 'summary' a cada slide en docs/data/dia-1-manifest.json (orden s01–s78)."""

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "docs/data/dia-1-manifest.json"

# Resúmenes alineados con el contenido visible en cada captura (sin nombre de archivo ni fecha).
SUMMARIES = [
    "Diapositiva «por qué estas tres clases»: objetivos del curso (IA + blockchain, aplicaciones, stack, demos, empleo, roadmap validado).",
    "Cita sobre actualizarse técnicamente y resultados de encuesta en WhatsApp (motivaciones de futuro y formación).",
    "Experiencia profesional del instructor: ingeniero telecom y software, más de 15 años; trayectoria en BBVA, Vodafone, Telefónica, AYESA y Oficina Europea de Patentes.",
    "«Cómo me sentía antes de blockchain»: hechos personales y consecuencias (desmotivación, sensación de quedarse atrás, trabajo solo por dinero).",
    "«Entendí que tenía que cambiar mi carrera»: libros, investigación, foco en 5G, IA y blockchain y profesionalización.",
    "«Mi camino hacia Web3»: línea de tiempo 2015–2026, foto de grupo, más de 500 alumnos en más de 20 países.",
    "Perfil del ponente Claudio Briceño (CEO CodeCrypto): banner de convocatoria con JS, React y Kubernetes y enlace a codecrypto.academy.",
    "«Qué vas a aprender en tres días»: sesiones directas, importancia de asistir a las tres y tono de formación tipo máster.",
    "Índice amplio del curso: plan de carrera Web3, transición Web2–Web3, DAOs, DeFi, identidad descentralizada, tokenización, trazabilidad, IA para devs y agentes.",
    "Día 1: preguntas sobre el mundo tech y el perfil del desarrollador; tres bloques (entorno actual, paso a Web3, seis aplicaciones típicas).",
    "Vista previa del día 2: casos de uso, stack Web3, demo técnica de tokenización y bloque blockchain + Web3 + IA.",
    "Vista previa del día 3: salidas laborales, proyectos de la comunidad y roadmap técnico 2026.",
    "Dos misiones: el trabajo de desarrollador no desaparece pero cambia el valor; Web3 como evolución desde Web2 (no solo «subirse» a la IA).",
    "Encuesta de motivación y titular sobre despidos masivos de programadores en grandes tecnológicas.",
    "Texto sobre predicciones de líderes tech: cita de Dario Amodei (Anthropic) y debate sobre minoría de desarrolladores humanos.",
    "IA que automatiza lógica, pruebas y despliegues; la IA «nivela» el campo y herramientas como ChatGPT.",
    "Hecho 2: necesidad de seguir aprendiendo y adaptar el perfil para diferenciarse en el mercado.",
    "Uso profesional de la IA con herramientas tipo Cursor y Claude Code sin convertirse en investigador de modelos.",
    "Hecho 3: no hace falta tirar todo el stack Web2 de golpe ni volverse solo «desarrollador IA» de la noche a la mañana.",
    "Definición de Web3 y blockchain: control, veracidad y propiedad; Web3 ligado a blockchain; IA como capa que necesita reglas en la base.",
    "Hecho 4: la evolución natural del perfil técnico es Web3; la IA ya tuvo un gran impulso y blockchain aún ofrece hueco profesional.",
    "Comparativa de millones de desarrolladores en lenguajes clásicos frente a unos 28.000 ingenieros blockchain en el mundo.",
    "Diapositiva «Lenguajes & Blockchains» con la misma idea de escasez de perfiles blockchain frente a lenguajes masivos.",
    "Comparativa de volumen de profesionales Web2 frente a Web3 y mensaje de oportunidad (aprox. uno de cada mil con conocimiento blockchain).",
    "Pregunta con código QR: qué harías hoy para actualizar tu perfil (opciones sobre IA, Web2 y especialización).",
    "Gráfico circular: sectores que adoptan blockchain y Web3 (TI/Telco, administración, finanzas, educación, cadena de suministro, etc.).",
    "Cuadrícula de ejemplos de gobiernos y países usando blockchain en servicios públicos y proyectos digitales.",
    "Misiones del bloque: explicar bien qué es blockchain y por qué importa la transición desde Web2.",
    "Tipos de arquitectura de red: centralizada (Web2) frente a descentralizada (Web3) con protocolo de consenso.",
    "Blockchain como DLT y bases de datos descentralizadas; reflexión inicial sobre cómo opera la red de Bitcoin.",
    "Matiz: blockchain es solo un tipo de DLT; existe un abanico más amplio de tecnologías de libro distribuido.",
    "Comparativa de DLT: blockchain, hashgraph, DAG y Holochain (tabla con minería, TPS, estructura y validación).",
    "Elección de blockchain según protocolos de consenso (PoW, PoS, PoA, etc.) y tabla comparativa de enfoques.",
    "Tipos de blockchain: públicas (sin permiso), privadas (con permiso e identidades conocidas) y federadas o de consorcio.",
    "Evolución Web1, Web2 y Web3 con logos representativos de cada era.",
    "Tabla «dos mundos»: equivalentes Web2 frente a aplicaciones descentralizadas (navegador, almacenamiento, redes, mensajería, etc.).",
    "Transición tecnológica: Web2 y Web3 como evolución de las aplicaciones y sistemas que ya usamos; flecha con fase intermedia «?».",
    "Mensaje: conviene dominar bien el mundo Web2 para transicionar a Web3; mismo esquema de flechas de transición.",
    "Esquema Web2 (centralizado) y Web3 (descentralizado) con la fase intermedia simbolizada con «?».",
    "Logos de grandes plataformas Web2 centralizadas y marcas de IA (nube y asistentes) como referencia del estado actual.",
    "Malla de logos de redes y proyectos del ecosistema Web3 descentralizado (Ethereum, Solana, Polygon, Cosmos, etc.).",
    "Coexistencia de sistemas Web2 y Web3 y etapa híbrida Web2.5 en la misma línea de flechas.",
    "Flecha de transición con logos en cada fase (ej. nubes y redes tradicionales vs redes blockchain y plataformas híbridas).",
    "Metáfora visual Web2 frente a Web3 con fotos y franja Web2 → Web2.5 → Web3.",
    "Tres imágenes generacionales para Web2, Web2.5 y Web3 con marcador en la fase intermedia.",
    "Introducción a «en qué aplicaciones trabajaré»: blockchain como tecnología transversal a sectores.",
    "Collage de noticias y ejemplos de las líneas de aplicación: tokenización, identidad, trazabilidad, DeFi, DAOs e IA + blockchain.",
    "Título de sección «1. Tokenización (RWA)» como inicio del bloque de aplicaciones.",
    "Definición de tokenizar activos tangibles e intangibles y beneficios (liquidez, fracción de propiedad, trazabilidad).",
    "Listado de qué activos tangibles se pueden tokenizar (inmuebles, maquinaria, vehículos, efectivo, stablecoins, arte, etc.).",
    "Tokenización de intangibles: propiedad intelectual, datos de clientes, know-how y software propietario.",
    "Noticia sobre tokenización de operación de petróleo y gas por decenas de millones de dólares en Latinoamérica.",
    "Definición de trazabilidad en cadena de suministro con datos inmutables y visibles para empresas y clientes.",
    "Esquema de qué se puede trazar: alimentación, logística, lucha contra falsificaciones y transparencia al consumidor.",
    "Noticia: Paraguay planea trazabilidad blockchain de la producción cárnica a nivel país.",
    "Portada del apartado «3. Identidad digital» dentro de las aplicaciones Web3.",
    "Ejemplos de identidad tradicional centralizada: banca móvil, títulos, tarjeta sanitaria, redes sociales y DNI.",
    "Artículo sobre IA y blockchain en educación y credenciales verificables en cadena.",
    "Identidad digital descentralizada (DID): cartera digital, pilotos europeos y calendario hacia credenciales digitales obligatorias.",
    "Caso de gobierno: Nuevo León (México), ventanilla digital, reducción de trámites e identidad; referencia a presentación en foro internacional.",
    "Bloque DeFi (punto 4) con logos de banca tradicional como puente hacia finanzas descentralizadas.",
    "Pregunta provocadora: qué van a comercializar los bancos al entrar en activos tokenizados y Web3.",
    "Listado de activos tangibles tokenizables que encajan en la narrativa bancaria (inmuebles, inventario, stablecoins, metales, etc.).",
    "Activos intangibles tokenizables: patentes, marcas, relación con clientes y know-how técnico.",
    "Mapa infográfico del ecosistema DeFi por categorías (wallets, préstamos, DEX, stablecoins, seguros, etc.).",
    "Noticia sobre adopción de moneda digital en Latinoamérica; ejemplo de Bolivia y enfoque en pagos y CBDC.",
    "Noticia BSL sobre stablecoins y opciones para remesas en Colombia según actor del sector.",
    "Organización tradicional: pirámide jerárquica de empresa (CEO, gerencia, staff) como contraste con modelos descentralizados.",
    "Diagrama de red de una DAO con validadores, usuarios, desarrolladores y capa blockchain.",
    "Noticia sobre Perú: plan de voto digital con blockchain para integridad electoral hacia elecciones 2026.",
    "Apartado «6. IA + blockchain» dentro de la lista de aplicaciones Web3.",
    "Comparativa en dos columnas: límites de la IA tradicional frente a IA apoyada en blockchain (transparencia, trazas, reglas claras).",
    "Texto sobre sinergia IA–blockchain y foto de charla TOKEN2049; blockchain como capa de confianza y auditoría frente a la IA.",
    "Noticia de alianza NTT DATA con ecosistema NEAR: nodo validador, programa ENO y staking institucional.",
    "Pregunta tipo test para el público con QR sobre afirmaciones correctas de blockchain y Web3.",
    "Agenda resumida del día 2: para qué sirve blockchain, stack real, demo de proyecto y convergencia con IA.",
    "Encuesta con QR: qué tema genera más ganas para la siguiente sesión (casos de uso, stack o demo).",
    "Agenda del día 3: salidas laborales, proyectos de alumnos y roadmap técnico para 2026.",
]


def main() -> None:
    if len(SUMMARIES) != 78:
        raise SystemExit(f"Se esperaban 78 resúmenes, hay {len(SUMMARIES)}")
    data = json.loads(MANIFEST.read_text(encoding="utf-8"))
    idx = 0
    for sec in data["sections"]:
        for slide in sec["slides"]:
            slide["summary"] = SUMMARIES[idx]
            idx += 1
    if idx != 78:
        raise SystemExit(f"Slides en manifest: {idx}")
    MANIFEST.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("OK:", MANIFEST)


if __name__ == "__main__":
    main()
