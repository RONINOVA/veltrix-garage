const $ = (s) => document.querySelector(s),
  reduce = matchMedia("(prefers-reduced-motion:reduce)");
const models = [
  [
    "Apex GT · 2026",
    "Q499 211 639 202C799 194 835 265 966 291L1126 302Q1142 304 1140 324",
    "Q548 215 668 219Q781 219 883 296",
    710,
  ],
  [
    "Terra SUV · 2025",
    "L505 155H1018L1110 301L1140 320",
    "L515 170H1004L1055 293",
    704,
  ],
  [
    "Metro Hatch · 2012",
    "Q489 178 613 178H895L1064 306L1090 320",
    "Q507 192 610 192H881L1005 294",
    670,
  ],
  [
    "Rally 4 · 1995",
    "L520 186H810L960 290L1148 320",
    "L531 198H802L919 295",
    693,
  ],
  [
    "Royale · 1968",
    "L471 195Q638 161 804 195L898 296L1162 320",
    "L482 207Q637 177 795 207L866 294",
    648,
  ],
  [
    "Utility Pickup · 1980",
    "L470 160H706V296H1160V320",
    "L483 172H686V294",
    615,
  ],
];
const faults = [
  [
    "پنچری جلو",
    /پنچر|پنجر|لاستیک|کم باد|تایر/,
    "باد لاستیک جلو خالی می‌شود و دماغه پایین می‌آید.",
  ],
  [
    "پنچری عقب",
    /(پنچر|پنجر|لاستیک|کم باد|تایر).*عقب|عقب.*(پنچر|پنجر|لاستیک|تایر)/,
    "لاستیک عقب زیر وزن ماشین پهن می‌شود.",
  ],
  [
    "جوش آوردن",
    /جوش|بخار|داغ|آمپر|رادیات/,
    "بخار از لبهٔ کاپوت بلند می‌شود. درِ رادیاتور داغ را باز نکنید.",
  ],
  ["دود اگزوز", /دود|اگزوز/, "دود تیره از اگزوز عقب بیرون می‌آید."],
  ["نشتی روغن", /روغن|نشت/, "قطره‌های روغن زیر موتور جمع می‌شوند."],
  ["خرابی چراغ", /چراغ|لامپ/, "چراغ جلو چند بار چشمک می‌زند و خاموش می‌شود."],
  ["لرزش موتور", /لرز|ریپ/, "بدنه روی چرخ‌ها می‌لرزد."],
  ["ترک شیشه", /شیشه|ترک/, "ترک‌ها از نقطهٔ ضربه روی شیشه پخش می‌شوند."],
];
let model = 0,
  f = -1,
  color = "#ff4500",
  old = color,
  painting = -Infinity,
  start = 0,
  frame;
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");
function wheel(x, id) {
  return `<g id="w${id}" transform="translate(${x} 438)"><g clip-path="url(#cut${id})"><circle r="95" fill="url(#rubber)" stroke="#17181b" stroke-width="4"/><circle r="89" fill="none" stroke="#ffffff20" stroke-dasharray="2 4" stroke-width="3"/><circle r="75" fill="none" stroke="#ffffff24"/><ellipse id="bulge${id}" cy="78" rx="0" ry="15" fill="#0b0c0f"/></g><circle r="68" fill="#16171b" stroke="url(#metal)" stroke-width="6"/><circle r="48" fill="#444750" stroke="#17181c" stroke-width="6" stroke-dasharray="2 5"/><rect x="32" y="-29" width="19" height="58" rx="7" fill="#da3d22"/>${repeat(model >= 4 ? 14 : 5, (i) => `<path transform="rotate(${(i * 360) / (model >= 4 ? 14 : 5)})" d="M-9 0L-17 -60L-9 -63L0 -25L11 -63L18 -61L7 0" fill="url(#metal)"/>`)}<circle r="15" fill="#1b1d23" stroke="#aaa"/>${repeat(5, (i) => `<circle transform="rotate(${72 * i})" cy="11" r="2.2" fill="url(#metal)"/>`)}<circle r="6" fill="url(#metal)"/></g>`;
}
function draw() {
  const [name, roof, glass, p] = models[model];
  const shape = `M45 471L54 414Q40 392 75 365C127 317 257 322 342 304${roof}Q1147 354 1156 370L1148 425L1155 454Q1147 471 1047 481C1066 272 814 282 833 482H367C387 280 134 280 153 481Z`;
  $("#stage").innerHTML =
    `<svg role="img" aria-label="${name}" viewBox="0 -65 1200 665"><defs><linearGradient id="metal" x2=".3" y2="1"><stop stop-color="#fff"/><stop offset=".4" stop-color="#565961"/><stop offset=".7" stop-color="#ddd"/><stop offset="1" stop-color="#555"/></linearGradient><clipPath id="skin"><path d="${shape}"/></clipPath><clipPath id="windows"><path d="M376 303${glass}Z"/></clipPath><radialGradient id="rubber"><stop offset=".72" stop-color="#040508"/><stop offset=".87" stop-color="#292b30"/><stop offset="1" stop-color="#090a0b"/></radialGradient><linearGradient id="shine" x2="0" y2="1">${["#fffa", "#fff0", "#0002", "#fff0", "#fff7", "#fff0", "#0005", "#fff2", "#0009"].map((v, i) => `<stop offset="${[0, 0.08, 0.36, 0.48, 0.49, 0.52, 0.85, 0.93, 1][i]}" stop-color="${v}"/>`).join("")}</linearGradient><linearGradient id="glass" x2=".4" y2="1"><stop stop-color="#768ca4"/><stop offset="1" stop-color="#080e17"/></linearGradient><radialGradient id="shadow"><stop/><stop offset="1" stop-opacity="0"/></radialGradient><clipPath id="flow"><path id="liquid"/></clipPath>${repeat(2, (i) => `<clipPath id="cut${i}"><rect id="limit${i}" x="-110" y="-100" width="220" height="197"/></clipPath>`)}</defs>
<ellipse cx="600" cy="530" rx="600" ry="53" fill="url(#shadow)"/><path d="M0 536H1200" stroke="#8885"/><g id="body"><path d="M82 436L195 344H1025L1141 442V487H80Z" fill="#090b10"/><path d="${shape}" fill="${old}"/><path id="coat" d="${shape}" fill="${color}" clip-path="url(#flow)"/><path d="${shape}" fill="url(#shine)" stroke="#fff6"/>
<g clip-path="url(#skin)"><path d="M84 354Q300 307 538 313L1148 304Q930 321 700 318T84 354" fill="#fff8"/><path d="M340 356Q730 340 945 323Q817 334 782 373Q639 371 340 356" fill="#0002"/><path d="M354 462Q702 433 862 373L819 455Z" fill="#0003"/><path d="M365 461L831 448L817 453Z" fill="#fff8"/><path d="M149 465C122 270 403 270 372 466M828 468C804 270 1075 270 1051 466" fill="none" stroke="#fff5" stroke-width="3"/>${model > 0 && model < 5 ? `<path d="M834 302Q856 337 817 386L778 460H680" stroke="#0009" stroke-width="2" fill="none"/><rect x="754" y="331" width="49" height="7" rx="3" fill="#16171b"/>` : ""}</g><path d="M376 303${glass}Z" fill="url(#glass)" stroke="url(#metal)" stroke-width="5"/><g clip-path="url(#windows)"><path d="M360 290Q580 238 1050 256V314H360Z" fill="#02060a55"/><path d="M468 314L610 144H687L524 314ZM547 314L702 144H724L561 314ZM730 314L910 144H946L780 314Z" fill="#ffffff10"/></g><path d="M${p} ${[222, 170, 192, 198, 191, 172][model]}l-30 ${[78, 130, 108, 102, 109, 128][model]}h20l22 -${[78, 130, 108, 102, 109, 128][model]}" fill="#10131b"/><path d="M424 306Q392 386 432 460H680L${p - 15} 302" fill="none" stroke="#060a10aa" stroke-width="2"/><path d="M380 472H824L836 489H363ZM56 401L127 413L141 472H39ZM1052 456H1156V482H1048Z" fill="#13161b"/><path d="M${p - 99} 333h53M405 306l-24 -34q64 -18 64 12l-27 12 9 10" stroke="#17191e" stroke-width="9" stroke-linecap="round"/><path d="M1035 323L1147 321L1153 349L1084 345Z" fill="#400617"/><path d="M1054 328L1143 326L1147 338H1092Z" fill="#ff1436"/><path d="M1066 329L1141 328" stroke="#ffb8a6" stroke-width="3"/><path d="M60 388L91 358L205 342L153 381Z" fill="#16171c"/><path d="M67 417L124 423L134 452L60 447Z" fill="#06090c"/><path d="M70 423L124 429M68 430L125 435M66 437L127 442" stroke="#42454a" stroke-width="2"/><g id="lamp"><path d="M77 378L103 362L186 350L151 371Z" fill="#b1dcff"/><path d="M82 381L153 375L180 354" stroke="white" fill="none" stroke-width="4"/><path d="M83 380L0 397V451Z" fill="#e7faff44"/></g><path id="crack" d="M552 251l-17 -13 -3 -12 -25 -6M552 251l11 -11 -2 -10 28 -6M552 251l-6 18 -17 9 -6 21M552 251l24 16 4 11 28 11M552 251l-28 2 -13 10 -50 9" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="400"/></g>${wheel(260, 0)}${wheel(940, 1)}<g id="fx"></g><g id="artist" visibility="hidden"><path d="M690 100l30 56h-40l-20 -33 -21 33h-34l32 -68" fill="#182235"/><path d="M630 115L644 36Q685 17 697 65L702 115Z" fill="#ffc13d"/><circle cx="654" cy="15" r="23" fill="#db9566"/><path d="M619 10q42 -58 61 0" fill="#ffc13d"/><path d="M676 59L636 85L593 69" fill="none" stroke="#eea863" stroke-width="18" stroke-linecap="round"/><g transform="rotate(-62 575 81)"><rect x="550" y="57" width="60" height="58" rx="6" fill="url(#metal)"/><ellipse cx="580" cy="57" rx="32" ry="10" fill="${color}"/></g></g><path id="stream" stroke="${color}" stroke-width="17" stroke-linecap="round"/></svg>`;
  tick();
}
const attr = (id, k, v) => $("#" + id).setAttribute(k, v),
  clamp = (x) => Math.min(1, Math.max(0, x));
function tick() {
  attr('artist','visibility',!reduce.matches && performance.now()-painting<2550?'visible':'hidden');
  cancelAnimationFrame(frame);
  const now = performance.now(),
    t = reduce.matches ? 5 : (now - start) / 1000,
    u = reduce.matches ? 5 : (now - painting) / 1000,
    d = 24 * (1 - (1 - clamp(t / 1.6)) ** 2),
    shake = f === 6 ? Math.sin(t * 47) * 4 : 0;
  attr(
    "body",
    "transform",
    `translate(0 ${shake}) rotate(${f === 0 ? -d / 11.87 : f === 1 ? d / 11.87 : 0} ${f === 0 ? 940 : 260} 438)`,
  );
  for (let i = 0; i < 2; i++) {
    let a = f === i ? d : 0;
    attr("w" + i, "transform", `translate(${i ? 940 : 260} ${438 + a})`);
    attr("limit" + i, "height", 197 - a);
    attr("bulge" + i, "rx", a * 3.5);
    attr("bulge" + i, "cy", 87 - a);
  }
  attr("lamp", "opacity", f === 5 && (t > 1.4 || Math.sin(t * 26) < 0) ? 0 : 1);
  attr(
    "crack",
    "stroke-dashoffset",
    f === 7 ? 400 * (1 - clamp(t / 1.2)) : 400,
  );
  let smoke = f === 3;
  $("#fx").innerHTML =
    f === 2 || smoke
      ? repeat(16, (i) => {
          let a = (t - i * 0.12) / 1.92;
          if (a < 0) return "";
          a %= 1;
          return `<circle cx="${smoke ? 1130 + 65 * a : 193 + Math.sin(i * 7 + a * 3) * 55}" cy="${smoke ? 477 - a * 140 : 337 - a * 290}" r="${6 + 43 * a}" fill="${smoke ? "#050506" : "white"}" opacity="${0.42 * (1 - a)}"/>`;
        })
      : f === 4
        ? `<ellipse cx="383" cy="550" rx="${90 * clamp((t - 0.55) / 2)}" ry="11" fill="#161009" stroke="#978040"/><circle cx="383" cy="${481 + 69 * ((t * 1.7) % 1) ** 2}" r="7" fill="#281d12"/>`
        : "";
  attr(
    "artist",
    "transform",
    `translate(0 ${[55, 0, 22, 31, 25, 0][model] - 260 * (1 - clamp(u * 2) + clamp((u - 2.05) * 2))})`,
  );
  attr(
    "stream",
    "d",
    u > 0.5 && u < 2.1
      ? `M546 ${[55, 0, 22, 31, 25, 0][model] + 60}Q520 141 550 ${60 + 190 * clamp((u - 0.5) * 4)}`
      : "",
  );
  const a = clamp((u - 0.65) / 1.6);
  attr(
    "liquid",
    "d",
    `M550 100L${550 - 700 * a} 120 ` +
      repeat(
        201,
        (i) =>
          `L${550 + (i - 100) * 7 * a} ${125 + 650 * a - 2 * Math.abs(i) + 30 * Math.sin(i * 0.46) + 13 * Math.sin(i * 0.92)}`,
      ) +
      "Z",
  );
  if (!reduce.matches && (u < 2.65 || t < 3 || [2, 3, 4, 6].includes(f)))
    frame = requestAnimationFrame(tick);
}
$("#model").innerHTML = models
  .map(([name], i) => `<option value="${i}">${name}</option>`)
  .join("");
$("#model").onchange = (e) => {
  model = +e.target.value;
  old = color;
  painting = -Infinity;
  start = performance.now();
  draw();
};
function choose(i) {
  f = i;
  start = performance.now();
  $("#status").textContent =
    i < 0 ? "خودرو سالم است. یک مشکل را انتخاب کنید." : faults[i][2];
  document.querySelectorAll("#faults button").forEach((b, j) => {
    b.classList.toggle("active", i === j);
    b.setAttribute("aria-pressed", i === j);
  });
  tick();
}
faults.forEach(([name], i) => {
  let b = document.createElement("button");
  b.textContent = name;
  b.onclick = () => choose(i);
  $("#faults").append(b);
});
$("#reset").onclick = () => {
  $("#query").value = "";
  choose(-1);
};
$("form").onsubmit = (e) => {
  e.preventDefault();
  let s = $("#query").value.replaceAll("ي", "ی").replaceAll("ك", "ک");
  let i = [1, 0, 2, 3, 4, 5, 6, 7].find((j) => faults[j][1].test(s));
  choose(i ?? -1);
  if (i == null)
    $("#status").textContent =
      "این مشکل هنوز شبیه‌سازی نشده؛ از گزینه‌های بالا انتخاب کنید.";
};
function paint(c) {
  old = color;
  color = c;
  $("#custom").value = c;
  painting = performance.now();
  document
    .querySelectorAll("#palette button")
    .forEach((b) => b.setAttribute("aria-pressed", b.title === c));
  draw();
}
for (let c of [
  "#ffffff",
  "#999da5",
  "#08090e",
  "#f00023",
  "#ff4500",
  "#ffc400",
  "#00b858",
  "#00c6ff",
  "#004cff",
  "#7500ff",
  "#fa0074",
]) {
  let b = document.createElement("button");
  b.title = c;
  b.style.background = c;
  b.onclick = () => paint(c);
  $("#palette").append(b);
}
$("#custom").onchange = (e) => paint(e.target.value);
paint(color);
painting = -Infinity;
choose(-1);
