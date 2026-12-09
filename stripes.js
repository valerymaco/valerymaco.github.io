// The stripes: sea temperature off Peru's coast. One stripe per year, from 1950–2025.
// Each value is the yearly average of the Coastal El Niño Index (ICEN, °C above or below normal),
// from IGP: http://met.igp.gob.pe/elnino/lista_eventos.html (ICEN with ERSSTv5 data).
// Any element with class="stripes" on the page gets drawn.

const ICEN_FIRST_YEAR = 1950;
const ICEN_YEARLY = [
  -1.42, 0.37, -0.76, 0.23, -1.93, -1.51, -0.97, 0.90, 0.02, -0.34,   // 1950–1959
  -0.71, -0.76, -1.20, -0.47, -1.41, 0.60, -0.98, -1.20, -0.89, 0.41,  // 1960–1969
  -1.24, -1.16, 1.18, -0.85, -0.81, -1.17, 0.42, -0.52, -0.75, 0.01,   // 1970–1979
  -0.36, -0.72, 0.62, 2.36, -0.52, -1.05, -0.23, 1.14, -0.93, -0.46,   // 1980–1989
  -0.43, 0.20, 0.65, 0.60, -0.34, -0.50, -1.00, 2.45, 1.63, -0.61,     // 1990–1999
  -0.47, -0.63, 0.32, -0.31, -0.37, -0.70, 0.16, -0.98, 0.39, 0.27,    // 2000–2009
  -0.49, -0.31, 0.19, -0.97, 0.52, 1.47, 0.72, 0.03, -0.40, -0.08,     // 2010–2019
  -0.52, -0.72, -1.16, 1.95, -0.11, 0.06,                              // 2020–2025
];

// Blue for a cold sea, red for a warm one (El Niño)
const STOPS = [[-2.0, "#1d5a85"], [-1.0, "#5b9cc4"], [-0.4, "#bcd8e8"], [0.0, "#eceff0"],
               [0.4, "#f5c6ad"], [1.0, "#e0714f"], [2.0, "#a8231f"]];

function stripeColour(value) {
  const v = Math.max(-2, Math.min(2, value));
  for (let i = 0; i < STOPS.length - 1; i++) {
    const [a, ca] = STOPS[i], [b, cb] = STOPS[i + 1];
    if (v >= a && v <= b) {
      const t = (v - a) / (b - a);
      const mix = [1, 3, 5].map(k => {
        const x = parseInt(ca.slice(k, k + 2), 16), y = parseInt(cb.slice(k, k + 2), 16);
        return Math.round(x + (y - x) * t);
      });
      return `rgb(${mix.join(",")})`;
    }
  }
}

function drawStripes(box) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", `0 0 ${ICEN_YEARLY.length} 1`);
  svg.setAttribute("preserveAspectRatio", "none");
  svg.setAttribute("aria-hidden", "true");            // the box itself carries the description
  ICEN_YEARLY.forEach((value, i) => {
    const rect = document.createElementNS(ns, "rect");
    rect.setAttribute("x", i);
    rect.setAttribute("width", 1.02);                 // a hair wider, so no gaps show between stripes
    rect.setAttribute("height", 1);
    rect.setAttribute("fill", stripeColour(value));
    const title = document.createElementNS(ns, "title");   // hover a stripe to see its year
    title.textContent = `${ICEN_FIRST_YEAR + i}: ${value > 0 ? "+" : ""}${value.toFixed(2)} °C`;
    rect.appendChild(title);
    svg.appendChild(rect);
  });
  box.appendChild(svg);
}

document.querySelectorAll(".stripes").forEach(drawStripes);
