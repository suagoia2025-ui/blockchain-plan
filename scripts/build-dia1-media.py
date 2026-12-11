#!/usr/bin/env python3
"""Renombra imágenes del día 1 por orden cronológico (birthtime) y genera manifest JSON."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "docs/public/imagenes-apoyo/Introduccion"
DST = ROOT / "docs/public/imagenes-apoyo/dia-1"
MANIFEST_OUT = ROOT / "docs/data/dia-1-manifest.json"

# Orden: misma secuencia que sorted(..., key=birthtime). Un slug por posición (01–NN).
SLUGS = [
    "01_objetivos_tres_clases_web3_blockchain_ia",
    "02_encuesta_whatsapp_motivacion_tecnica",
    "03_cv_instructor_telecom_bbva_telefonica",
    "04_narrativa_personal_antes_blockchain",
    "05_cambio_carrera_investigacion_5g_ia",
    "06_timeline_codecrypto_academy_alumnos",
    "07_linkedin_claudio_briceno_banner_codecrypto",
    "08_linkedin_perfil_profesional_continuacion",
    "09_banner_crack_tecnico_primera_generacion",
    "10_temario_dia1_entorno_web2_web3_aplicaciones",
    "11_entorno_tech_contexto_aula_01",
    "12_entorno_tech_contexto_aula_02",
    "13_entorno_tech_contexto_aula_03",
    "14_entorno_tech_contexto_aula_04",
    "15_amodei_antropic_90_porciento_codigo_ia",
    "16_referentes_industria_desarrolladores_minoría",
    "17_automatizacion_cualificaciones_programadores",
    "18_entorno_tech_cierre_bloque_01",
    "19_entorno_tech_cierre_bloque_02",
    "20_web3_blockchain_definicion_encaje_profesional",
    "21_transicion_web2_web3_apertura",
    "22_mercado_28_mil_ingenieros_blockchain_vs_lenguajes",
    "23_entorno_tech_slide_seguimiento_01",
    "24_video_intro_blockchain_animacion",
    "25_blockchain_por_que_importa_slide",
    "26_blockchain_que_es_intro_01",
    "27_blockchain_que_es_intro_02",
    "28_tipos_arquitectura_red_intro",
    "29_arquitectura_centralizada_vs_descentralizada_web2_web3",
    "30_protocolo_consenso_red_distribuida",
    "31_blockchain_propiedades_inmutabilidad",
    "32_distribucion_datos_hash",
    "33_bloques_encadenados_explicacion",
    "34_evolucion_web1_web2_web3_comparativa_logos",
    "35_transicion_timeline_web2_web2_5_web3",
    "36_transicion_metaphora_generaciones",
    "37_web3_stack_capas_01",
    "38_web3_stack_capas_02",
    "39_web3_stack_capas_03",
    "40_web3_aplicaciones_seis_ejes",
    "41_aplicaciones_casos_uso_sector_01",
    "42_aplicaciones_casos_uso_sector_02",
    "43_aplicaciones_casos_uso_sector_03",
    "44_transicion_web2_web3_fotos_timeline",
    "45_aplicaciones_ecosistema_tokenizacion_intro",
    "46_tokenizacion_ciudad_isometrica",
    "47_tokenizacion_activos_digitales",
    "48_tokenizacion_financiera_instrumentos",
    "49_tokenizacion_tangible_lista_activos_reales",
    "50_tokenizacion_rentas_valor_extra",
    "51_tokenizacion_rwa_petroleo_latam_75_millones",
    "52_trazabilidad_supply_chain_caso",
    "53_trazabilidad_sector_extra",
    "54_salud_blockchain_caso_estudio",
    "55_aplicaciones_noticia_medio",
    "56_identidad_descentralizada_caso",
    "57_daos_gobernanza_intro",
    "58_resumen_bloque_aplicaciones_web3",
    "59_caso_gobierno_nl_linea_mexico_eth_denver",
    "60_comunidad_proyectos_codecrypto",
    "61_stablecoins_remesas_contexto",
    "62_stablecoins_finanzas_descentralizadas",
    "63_stablecoins_remesas_colombia_bsl",
    "64_desci_blockchain_cita",
    "65_stablecoins_remesas_colombia_articulo",
    "66_ia_blockchain_ecosistema_convergencia",
    "67_ia_blockchain_casos_slide",
    "68_ia_blockchain_equilibrio_cita",
    "69_bloque_cierre_aplicaciones_01",
    "70_bloque_cierre_aplicaciones_02",
    "71_bloque_cierre_slide_01",
    "72_bloque_cierre_slide_02",
    "73_ia_blockchain_token2049_equilibrio",
    "74_slide_aplicaciones_ia_bloque_extra",
    "75_pregunta_interactiva_publico_qr_web3",
    "76_vista_previa_dia2_temario_stack_demo_tokenizacion",
    "77_vista_previa_dia2_detalle_extra",
    "78_vista_previa_dia3_salidas_laborales_roadmap_2026",
]

SECTIONS = [
    ("intro", "Introducción y ponente", 1, 10),
    ("entorno", "Entorno tech y mercado", 11, 22),
    ("blockchain", "Blockchain, Web3 y transición", 23, 44),
    ("aplicaciones", "Tokenización y aplicaciones reales", 45, 70),
    ("preview", "Cierre, quiz y vista previa Día 2 / Día 3", 71, 78),
]


def birth_key(p: Path) -> float:
    st = p.stat()
    return getattr(st, "st_birthtime", st.st_mtime)


def main() -> None:
    pngs = [p for p in SRC.iterdir() if p.suffix.lower() == ".png"]
    pngs.sort(key=birth_key)
    DST.mkdir(parents=True, exist_ok=True)
    manifest_sections: dict[str, dict] = {sid: {"id": sid, "label": lab, "slides": []} for sid, lab, _, _ in SECTIONS}

    from datetime import datetime

    if len(pngs) != len(SLUGS):
        raise SystemExit(f"Cantidad de PNG ({len(pngs)}) != slugs ({len(SLUGS)})")
    for i, (src, slug) in enumerate(zip(pngs, SLUGS)):
        seq = i + 1
        new_name = f"{slug}.png"
        dst = DST / new_name
        shutil.move(str(src), str(dst))
        st = dst.stat()
        created = getattr(st, "st_birthtime", st.st_mtime)
        created_iso = datetime.fromtimestamp(created).strftime("%Y-%m-%d %H:%M:%S")
        parts = slug.split("_")
        title_words = parts[1:] if parts[0].isdigit() else parts
        title = " ".join(title_words).replace(" web3 ", " Web3 ").replace(" ia ", " IA ")

        slide = {
            "id": f"s{seq:02d}",
            "file": new_name,
            "src": f"/imagenes-apoyo/dia-1/{new_name}",
            "title": title,
            "created": created_iso,
            "summary": "",
        }
        for sid, _, lo, hi in SECTIONS:
            if lo <= seq <= hi:
                manifest_sections[sid]["slides"].append(slide)
                break

    MANIFEST_OUT.parent.mkdir(parents=True, exist_ok=True)
    out = {
        "title": "Día 1 — Hilo conductor (orden por captura)",
        "sections": [manifest_sections[sid] for sid, _, _, _ in SECTIONS],
    }
    MANIFEST_OUT.write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"OK: {len(pngs)} archivos en {DST.relative_to(ROOT)}")
    print(f"OK: manifest -> {MANIFEST_OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
