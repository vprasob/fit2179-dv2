// Shared visual config — keeps every chart consistent and low on chartjunk
const VL_CONFIG = {
  font: "Source Sans 3",
  title: { font: "Playfair Display", fontSize: 16, fontWeight: 700, anchor: "start", subtitleColor: "#6b6a64", subtitleFontSize: 12 },
  axis: { grid: false, domain: false, ticks: false, labelColor: "#6b6a64", titleColor: "#6b6a64", titleFontWeight: "normal" },
  legend: { titleFontWeight: "normal" },
  view: { stroke: null },
  background: "transparent"
};

const OPTS = { actions: false, renderer: "svg", config: VL_CONFIG };

async function chart(elId, specPath) {
  try {
    const r = await fetch(specPath);
    if (!r.ok) throw new Error(r.status + " loading " + specPath);
    const spec = await r.json();
    await vegaEmbed("#" + elId, spec, OPTS);
  } catch (e) {
    console.error(e);
    document.getElementById(elId).innerHTML =
      "<p style='color:#b3261e;font-size:.85rem'>Could not load " + specPath + " (" + e.message + ")</p>";
  }
}

// Stat cards (numbers come straight from your cleaned EPBC data)
const CARDS = [
  { num: "2,200", lbl: "Species listed as threatened under the EPBC Act", src: "EPBC List, 2026", c: "" },
  { num: "39", lbl: "Mammal species already extinct. The world's worst rate", src: "EPBC List, 2026", c: "c2" },
  { num: "755", lbl: "Threatened species in NSW alone, the highest of any state", src: "EPBC List, 2026", c: "c3" }
];
document.getElementById("stat-cards").innerHTML = CARDS.map(c =>
  `<div class="stat-card ${c.c}"><div class="num">${c.num}</div><p class="lbl">${c.lbl}</p><p class="src">Source: ${c.src}</p></div>`
).join("");

// Charts
chart("chart-donut",     "specs/donut.json");
chart("chart-bar",       "specs/bar.json");
chart("chart-map",       "specs/map.json");
chart("chart-heatmap",   "specs/heatmap.json");
chart("chart-ce-state",  "specs/ce_state.json");
chart("chart-extinct",   "specs/extinct.json");
chart("chart-normalized","specs/normalized.json");
chart("chart-epbc-iucn", "specs/epbc_iucn.json");
chart("chart-area",      "specs/area.json");
chart("chart-yearbar",   "specs/yearbar.json");
