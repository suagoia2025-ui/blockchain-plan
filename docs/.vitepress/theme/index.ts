import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme";
import "./custom.css";

import CollapsibleExample from "./components/CollapsibleExample.vue";
import ConceptBubbles from "./components/ConceptBubbles.vue";
import Dia1Board from "./components/Dia1Board.vue";
import Dia2Board from "./components/Dia2Board.vue";
import Dia3Board from "./components/Dia3Board.vue";
import FigureLightbox from "./components/FigureLightbox.vue";
import GraphView from "./components/GraphView.vue";
import MindMap from "./components/MindMap.vue";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("CollapsibleExample", CollapsibleExample);
    app.component("ConceptBubbles", ConceptBubbles);
    app.component("Dia1Board", Dia1Board);
    app.component("Dia2Board", Dia2Board);
    app.component("Dia3Board", Dia3Board);
    app.component("FigureLightbox", FigureLightbox);
    app.component("GraphView", GraphView);
    app.component("MindMap", MindMap);
  },
} satisfies Theme;
