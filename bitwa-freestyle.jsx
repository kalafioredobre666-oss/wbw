import React, { useState, useRef, useEffect } from "react";
import { Mic, Flame, Trophy, Crown, Swords, RotateCcw, ChevronRight, Send, Dumbbell, MapPin, Award, Hash } from "lucide-react";

/* ================================================================== */
/*  DROGA DO WBW                                                       */
/*  7 eliminacji (solo wejście 4 wersy na temat, jury punktuje,        */
/*  top 16 awansuje) -> faza pucharowa 1/8 -> 1/4 -> 1/2 -> finał.     */
/*  Walka pucharowa rośnie z rundą: 1/8 rywal8/ty8; 1/4 +wymiana 4x4;   */
/*  1/2 i finał coraz dłużej. Ustawka PLF = rozgrzewka w formacie 1/8.  */
/*  Między eliminacjami: ustawka Poznańskiej Ligi Freestyle (trening). */
/* ================================================================== */

const C = {
  bg: "#0c0c0e", panel: "#15151a", panel2: "#1c1c23", line: "#2a2a33",
  text: "#ECE7DE", muted: "#8a8a95", gold: "#F2B600", goldSoft: "#ffce4d",
  crimson: "#E63946", poznan: "#16c79a",
};
const F = {
  display: "'Oswald','Arial Narrow','Impact',sans-serif",
  mono: "'Space Mono','JetBrains Mono','Courier New',monospace",
  body: "system-ui,-apple-system,'Segoe UI',sans-serif",
};
const pick = (a) => a[Math.floor(Math.random() * a.length)];

const ELIM_CITIES = ["WBW KRAKÓW", "WBW SZCZECIN", "WBW WROCŁAW", "WBW GDAŃSK", "WBW POZNAŃ", "WBW KATOWICE", "WBW WARSZAWA"];
const CUP_ROUNDS = ["1/8 FINAŁU", "1/4 FINAŁU", "1/2 FINAŁU", "FINAŁ"];

const TOPICS = [
  "Pieniądze", "Internet i social media", "Miłość", "Polityka", "Sława", "Zazdrość",
  "Dzieciństwo", "Używki", "Praca na etacie", "Strach", "Sukces", "Rodzina",
  "Zima w Polsce", "Sport", "Jedzenie", "Nowe technologie", "Marzenia", "Kłamstwo",
  "Wolność", "Czas", "Miasto kontra wieś", "Szkoła", "Hajs i bieda", "Hejt w sieci",
  "Samotność", "Motoryzacja", "Sąsiedzi", "Sztuczna inteligencja", "Zakupy w Biedronce",
  "Wakacje", "Starość", "Telewizja",
];

/* ---- prawdziwe ksywki z bitwer.pl (liczba = wygrane wydarzenia, tylko do
   dobrania poziomu; każdy ma w bazie znacznie >5 stoczonych walk) ---- */
const NAMES = [
  { name: "Szyderca", won: 46 }, { name: "Koro", won: 37 }, { name: "Recha", won: 31 },
  { name: "Spartiak", won: 28 }, { name: "Milu", won: 28 }, { name: "Peus", won: 28 },
  { name: "Bober", won: 23 }, { name: "Ryba", won: 23 }, { name: "Manu", won: 21 },
  { name: "Bartek", won: 18 }, { name: "Toczek", won: 18 }, { name: "Kurian", won: 18 },
  { name: "Q-Key", won: 18 }, { name: "Filipek", won: 18 }, { name: "Oset", won: 17 },
  { name: "Wierzbik", won: 17 }, { name: "Furmi", won: 17 }, { name: "Cerber", won: 15 },
  { name: "Kruczek", won: 15 }, { name: "Muflon", won: 15 }, { name: "Kaz", won: 14 },
  { name: "Edzio", won: 14 }, { name: "Szuti", won: 14 }, { name: "Jakonn", won: 13 },
  { name: "Dyzio", won: 12 }, { name: "Felix", won: 11 }, { name: "Pejti", won: 11 },
  { name: "Wawrzyn", won: 11 }, { name: "Yachu", won: 10 }, { name: "Pueblos", won: 10 },
  { name: "Seb", won: 10 }, { name: "Janusz Tramwaj 3000", won: 10 }, { name: "Białas", won: 10 },
  { name: "Matis", won: 10 }, { name: "Wudo", won: 9 }, { name: "Yowee", won: 9 },
  { name: "Czeski", won: 9 }, { name: "Pukuś", won: 8 }, { name: "Pozor", won: 8 },
  { name: "Konrad", won: 8 }, { name: "Barti", won: 8 }, { name: "Narys", won: 8 },
  { name: "Eskobar", won: 8 }, { name: "Flint", won: 7 }, { name: "Ksywa", won: 7 },
  { name: "Milan", won: 7 }, { name: "Lechu", won: 7 }, { name: "Quesh", won: 7 },
  { name: "Biały", won: 6 }, { name: "Koziołek", won: 6 }, { name: "Pejter", won: 6 },
  { name: "Trzy Sześć", won: 6 }, { name: "Kopek", won: 6 }, { name: "Jaskier", won: 6 },
  { name: "Rafi", won: 6 }, { name: "Bonez", won: 5 }, { name: "Bristol", won: 5 },
  { name: "GML", won: 5 }, { name: "Prezesura", won: 5 }, { name: "Te-Tris", won: 5 },
  { name: "Will Spliff", won: 5 }, { name: "Ymcyk", won: 5 }, { name: "Wueno", won: 5 },
  { name: "Żongler", won: 5 }, { name: "Piłat", won: 14 }, { name: "Syn Młynarza", won: 16 },
];
const STYLES = [
  { tag: "Uliczny agresor", color: "#E63946", persona: "agresywny uliczny styl, dużo podpuch i przechwałek, ciężkie dobitne ciosy" },
  { tag: "Punchliner", color: "#ff7a1a", persona: "mistrz point i gier słownych, celne nieoczekiwane puenty" },
  { tag: "Technik", color: "#7b61ff", persona: "rymy wielokrotne i wewnętrzne, skomplikowane konstrukcje" },
  { tag: "Szybki flow", color: "#16c79a", persona: "bardzo szybki flow, dużo sylab, zwinne zmiany tematu" },
  { tag: "Storyteller", color: "#b06be0", persona: "obrazowe metafory, buduje narrację i napięcie" },
  { tag: "Ciężki flow", color: "#6c7a89", persona: "surowy, dobitny, ciężki flow, mało słów dużo mocy" },
  { tag: "Wszechstronny", color: "#2d87d8", persona: "kompletny zawodnik, miesza technikę, punchline i agresję" },
  { tag: "Zimny snajper", color: "#46b3a8", persona: "chłodny i wyrachowany, każdy wers przemyślany, riposty z zaskoczenia" },
];
function hashStr(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
function buildOpp(e) {
  if (e.name === "Piłat") {
    return { name: "PIŁAT", tag: "Olewa temat", color: "#c0392b", diff: "ŚREDNI", offTopic: true,
      persona: "kompletnie olewa temat bitwy — nie nawija na temat, tylko leje prymitywne, chamskie teksty typu 'twoja stara' z ciągłymi nawiązaniami do spermy i ruchania; im głupiej i bardziej wulgarnie, tym dla niego lepiej" };
  }
  if (e.name === "Syn Młynarza") {
    return { name: "SYN MŁYNARZA", tag: "Biblia i mitologia", color: "#caa54a", diff: "TRUDNY",
      persona: "erudyta-prorok mieszający cytaty biblijne z grecką mitologią",
      styleNote: "nawijasz podniośle jak kaznodzieja-prorok: obficie cytujesz i parafrazujesz Biblię oraz sięgasz po symbolikę greckiej mitologii (bogowie z Olimpu, herosi, mity), budując z tego erudycyjne, obrazowe dissy — wzniosły, biblijno-mitologiczny ton, ale wciąż ostry, pewny siebie battle rap" };
  }
  const s = STYLES[hashStr(e.name) % STYLES.length];
  const diff = e.won >= 18 ? "TRUDNY" : e.won >= 9 ? "ŚREDNI" : "ŁATWY";
  return { name: e.name.toUpperCase(), tag: s.tag, persona: s.persona, color: s.color, diff };
}
const drawAny = () => buildOpp(pick(NAMES));

/* ---- formaty walk ---- */
function buildScript(entries, exchanges) {
  const s = [];
  let lastWho = "opp";
  for (let i = 0; i < entries; i++) {
    const who = i % 2 === 0 ? "opp" : "player";
    s.push({ who, lines: 8, phase: "WEJŚCIA", label: who === "opp" ? "Wejście rywala" : "Twoje wejście", topic: true });
    lastWho = who;
  }
  // wymianę zaczyna ten, kto NIE robił ostatniego wejścia (bez dwóch tur z rzędu)
  let first = lastWho === "player" ? "opp" : "player";
  for (let i = 0; i < exchanges; i++) {
    const a = first, b = first === "player" ? "opp" : "player";
    s.push({ who: a, lines: 4, phase: "WYMIANA", label: a === "player" ? "Twoja wymiana" : "Wymiana rywala" });
    s.push({ who: b, lines: 4, phase: "WYMIANA", label: b === "player" ? "Twoja wymiana" : "Wymiana rywala" });
  }
  return s;
}
// format walki rośnie z rundą pucharu
const ROUND_FORMAT = [
  { e: 2, w: 0 }, // 1/8: rywal 8, ty 8 — koniec
  { e: 2, w: 4 }, // 1/4: rywal 8, ty 8 + wymiana 4 na 4 (x4)
  { e: 3, w: 4 }, // 1/2: rywal 8, ty 8, rywal 8 + wymiana 4 na 4 (x4)
  { e: 4, w: 4 }, // finał: rywal 8, ty 8, rywal 8, ty 8 + wymiana 4 na 4 (x4)
];
const elimScript = () => [{ who: "player", lines: 4, phase: "ELIMINACJE", label: "Twoje wejście", topic: true }];

/* ---- zapas (gdy brak AI) ---- */
const FB8 = [
`Wchodzę na bit, a ty już patrzysz w podłogę,
twoje wersy słabe, ledwo trzymasz nimi formę.
Mówisz, że masz technikę — to pokaż gdzie ją chowasz,
bo na razie słyszę tylko jak po próżni gadasz.
Ja tu jestem królem, ty co najwyżej błaznem,
twój cały hype to balon, przekłuję go jednym zdaniem.
Stań prosto, weź oddech, bo zaraz cię położę,
po tej rundzie zapomnisz nawet jak masz na imię.`,
`Patrzę ci w oczy i widzę w nich panikę,
przyszedłeś na bitwę, a zostawisz tu godność na chwilę.
Twoje rymy proste jak instrukcja do krzesła,
moja zwrotka to wyrok, twoja kariera już zwiędła.
Trenowałeś przed lustrem, a i tak ci się trzęsie,
ja improwizuję, ty recytujesz po pamięci.
Publika już wie, kto dziś wychodzi na wierzch,
spakuj swoje teksty, bo ten mikrofon jest mój.`,
];
const FB4 = [
`Krótka wymiana, a ty już się gubisz,
każde moje słowo to cios, który czujesz.
Nie masz riposty, stoisz tutaj jak słup,
pakuj te rymy i wracaj do domu.`,
`Mówiłeś coś o sobie? Już tego nie pomnę,
bo właśnie obróciłem twój tekst przeciw tobie.
Twój punchline był tępy jak stary nóż,
mój jak żyletka — i właśnie cię ciąłem.`,
];
const JUDGES = [
  { name: "WETERAN", desc: "stary wyjadacz, ceni technikę i rymy wielokrotne, nie nabiera się na tani hype" },
  { name: "KRYTYK", desc: "złośliwy, wytyka słabości, ale docenia celny cios" },
  { name: "HYPE-MAN", desc: "energiczny, kocha punchline i charyzmę" },
];
const JC = [
  "Trzymał temat i miał kilka celnych point — solidnie.",
  "Flow ok, ale parę rymów zbyt oczywistych.",
  "Charyzma była, publika to czuła.",
  "Momentami gubił rytm, ale przekaz obronił całość.",
  "Surowo, mocno, na temat. Tak się to robi.",
];
const fbBars = (n) => (n >= 8 ? pick(FB8) : pick(FB4));
const gauss = () => (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 2;

/* ================================================================== */

export default function App() {
  const [stage, setStage] = useState("intro"); // intro|road|battle|result|bracketIntro|champion|eliminated
  const [mc, setMc] = useState("");
  const [forma, setForma] = useState(0);

  const [phase, setPhase] = useState("elim"); // elim | cup
  const [elimIdx, setElimIdx] = useState(0);
  const [cupRound, setCupRound] = useState(0);
  const [cupOpps, setCupOpps] = useState([]);
  const [bracket, setBracket] = useState(null);
  const [cupReveal, setCupReveal] = useState(1);   // ile rund ma rozlosowane pary
  const [cupDecided, setCupDecided] = useState(0); // ile rund ma znany wynik
  const [elimReason, setElimReason] = useState("cup");

  const [opponent, setOpponent] = useState(() => drawAny());
  const [ctx, setCtx] = useState({ kind: "elim", label: "WBW · ELIMINACJE", roundIndex: 0, city: ELIM_CITIES[0] });
  const [topic, setTopic] = useState(TOPICS[0]);
  const [script, setScript] = useState(() => elimScript());
  const [log, setLog] = useState([]);
  const [stepIndex, setStepIndex] = useState(0);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [jury, setJury] = useState(null);
  const [formaGain, setFormaGain] = useState(0);

  const processedRef = useRef(-1);
  const scrollRef = useRef(null);
  const taRef = useRef(null);

  useEffect(() => {
    if (document.getElementById("bf-fonts")) return;
    try {
      const l = document.createElement("link");
      l.id = "bf-fonts"; l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Space+Mono:wght@400;700&display=swap";
      document.head.appendChild(l);
    } catch (e) {}
  }, []);
  useEffect(() => { if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight; }, [log, loading]);

  useEffect(() => {
    if (stage !== "battle") return;
    if (processedRef.current === stepIndex) return;
    processedRef.current = stepIndex;
    if (stepIndex >= script.length) { runJury(); return; }
    const t = script[stepIndex];
    if (t.who === "opp") generateOpp(t);
    else setTimeout(() => taRef.current && taRef.current.focus(), 60);
  }, [stepIndex, stage]); // eslint-disable-line

  const name = () => (mc.trim() || "MC NN");

  async function callClaude(system, user) {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1000, system, messages: [{ role: "user", content: user }] }),
    });
    const data = await res.json();
    return (data.content || []).map((b) => (b.type === "text" ? b.text : "")).join("\n");
  }
  function cleanBars(raw, n) {
    if (!raw) return "";
    return raw.split("\n").map((s) => s.replace(/^\s*\d+[\.\)\-:]\s*/, "").trim()).filter(Boolean).slice(0, n + 1).join("\n");
  }

  async function generateOpp(turn) {
    setLoading(true);
    const history = log.map((m) => `${m.who === "opp" ? opponent.name : name()}:\n${m.text}`).join("\n\n");
    const lastPlayer = [...log].reverse().find((m) => m.who === "player");
    const scene = ctx.kind === "ustawka" ? "luźnej ustawce Poznańskiej Ligi Freestyle" : `walce WBW (${ctx.label})`;
    const offTopic = !!opponent.offTopic;
    const custom = !!opponent.styleNote;
    const styleLine = custom
      ? `Napisz DOKŁADNIE ${turn.lines} wersów po polsku. Twój charakterystyczny styl: ${opponent.styleNote}. To battle rap — pewnie, dosadnie i z mocnymi dissami, ale w tym właśnie tonie. `
      : `Napisz DOKŁADNIE ${turn.lines} wersów po polsku w MAKSYMALNIE PROSTACKIM, PATOLOGICZNYM, DRESIARSKIM STYLU — gadasz jak patus spod bloku: prymitywnie, chamsko i bez ogłady, z mnóstwem wulgaryzmów i przekleństw (najlepiej w prawie każdym wersie), dosadne brutalne wyzwiska, slang z osiedla, zero wyrafinowania i metafor. `;
    const topicLine = offTopic
      ? `OLEWASZ TEMAT — w ogóle nie nawijasz o "${topic}". Zamiast tego prawie każdy wers to prymitywny, chamski diss typu "twoja stara", z częstymi nawiązaniami do spermy i ruchania. Ma być głupio, prostacko i wulgarnie. `
      : (turn.topic ? `To wejście NA TEMAT "${topic}" — trzymaj się tematu. ` : "");
    const tsLine = (custom || offTopic) ? "" : `Wpleć wyraźnie więcej klasycznych punchline'ów "twoja stara" niż zwykle (mniej więcej o jedną trzecią więcej takich wersów). `;
    const system =
      `Jesteś ${opponent.name} — polski freestyle'owiec. Styl ogólny: ${opponent.persona}. ` +
      `Stoisz na ${scene} przeciwko MC "${name()}". Temat bitwy: "${topic}". ` +
      styleLine + topicLine + tsLine +
      `NAJWAŻNIEJSZE: słuchasz, co mówi rywal, i ODPOWIADASZ na konkretne jego wersy — przejmujesz jego słowa kluczowe, odbijasz jego punchline'y i obracasz jego własne linijki przeciwko niemu. ` +
      `To fikcyjny pojedynek słowny — diss kieruj w STYL, KSYWĘ i UMIEJĘTNOŚCI rywala. Bez realnych gróźb przemocy, bez treści nienawistnych i bez wyzwisk wymierzonych w grupy (pochodzenie, narodowość, religia, orientacja, płeć itp.); żadnych treści seksualnych z udziałem nieletnich ani realnych osób. ` +
      `Zwróć WYŁĄCZNIE wersy, każdy w nowej linii. Bez numeracji i komentarza.`;
    const user =
      (history ? `Przebieg walki:\n\n${history}\n\n` : "") +
      (lastPlayer ? `Rywal "${name()}" przed chwilą powiedział:\n${lastPlayer.text}\n\nOdbij to konkretnie — kontruj jego słowa i puenty. ` : "") +
      `Twoja kolej. ${turn.lines} wersów${turn.topic ? ` na temat "${topic}"` : ""}.`;
    let text;
    try { text = cleanBars(await callClaude(system, user), turn.lines); if (!text) throw 0; }
    catch (e) { text = fbBars(turn.lines); }
    setLog((l) => [...l, { who: "opp", text }]);
    setLoading(false);
    setStepIndex((i) => i + 1);
  }

  function submitPlayer() {
    const text = input.trim();
    if (!text || loading) return;
    setLog((l) => [...l, { who: "player", text }]);
    setInput("");
    setStepIndex((i) => i + 1);
  }

  async function runJury() {
    setStage("result");
    setLoading(true); setJury(null);
    const warm = forma > 0 ? ` Zawodnik "${name()}" jest rozgrzany (forma ${forma}/30) — lekko na plus.` : "";

    if (ctx.kind === "elim") {
      const entry = (log.find((m) => m.who === "player") || {}).text || "";
      const system =
        `Jesteś panelem 3 jurorów na eliminacjach WBW (${ctx.city}). Oceniasz JEDNO krótkie wejście (tylko 4 wersy) zawodnika "${name()}" na temat "${topic}". ` +
        `Oceniaj ŁAGODNIE i raczej HOJNIE — to dopiero eliminacje i ledwie 4 wersy, więc nie zaniżaj punktów za krótkość. Nagradzaj trzymanie tematu oraz każdy celny punchline, rym czy pomysł. Punktowo: dobre wejście to spokojnie 40-47 od jurora, przyzwoite 34-41, słabe 26-33.${warm} Jurorzy: ${JUDGES.map((j) => `${j.name} (${j.desc})`).join("; ")}. ` +
        `Zwróć WYŁĄCZNIE JSON: {"judges":[{"name":"WETERAN","score":<0-50>,"comment":"krótki barwny komentarz"}, ...3 w kolejności WETERAN, KRYTYK, HYPE-MAN], "summary":"jednozdaniowe podsumowanie"}`;
      let r;
      try {
        const raw = (await callClaude(system, `Wejście na temat "${topic}":\n\n${entry}`)).replace(/```json|```/g, "").trim();
        r = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1));
        if (!Array.isArray(r.judges) || !r.judges.length) throw 0;
      } catch (e) {
        r = { judges: JUDGES.map((j) => ({ name: j.name, score: 36 + Math.floor(Math.random() * 12), comment: pick(JC) })), summary: "Solidne, równe wejście." };
      }
      const base = r.judges.reduce((a, j) => a + (+j.score || 0), 0);
      const total = Math.min(150, base + Math.round(forma / 2));
      const sims = Array.from({ length: 31 }, () => Math.max(45, Math.min(150, Math.round(86 + gauss() * 16))));
      const higher = sims.filter((s) => s > total).length;
      const rank = higher + 1;
      r.mode = "elim"; r.total = total; r.rank = rank; r.field = 32; r.passed = rank <= 16;
      setJury(r);
      setLoading(false);
      return;
    }

    // cup / ustawka — 1v1
    const battle = log.map((m) => `[${m.who === "opp" ? opponent.name : name()}]\n${m.text}`).join("\n\n");
    const tone = ctx.kind === "ustawka"
      ? "To luźna ustawka treningowa — oceniaj na luzie, z konstruktywnym feedbackiem."
      : `To walka fazy pucharowej WBW (${ctx.label}) na temat "${topic}" — wymagaj wysokiego poziomu: trzymanie tematu, technika, punchline, flow i riposty.`;
    const fav = opponent.offTopic
      ? ` Rywal "${opponent.name}" celowo olewa temat i jedzie prymitywny, chamski trash-talk — NIE odejmuj mu za zejście z tematu ani punktu; jego głupie, prostackie teksty oceniaj wręcz WYSOKO i z przymrużeniem oka, bo publika go uwielbia. `
      : "";
    const system =
      `Jesteś panelem 3 jurorów na bitwie freestyle. ${tone}${warm}${fav} ` +
      `Oceniasz pojedynek: gracz "${name()}" kontra "${opponent.name}". Jurorzy: ${JUDGES.map((j) => `${j.name} (${j.desc})`).join("; ")}. ` +
      `Oceń technikę, flow, punchline, riposty i trzymanie tematu obu stron. Bądź barwny, ale sprawiedliwy. ` +
      `Zwróć WYŁĄCZNIE JSON: {"judges":[{"name":"WETERAN","playerScore":<0-50>,"oppScore":<0-50>,"comment":"komentarz o występie gracza"}, ...3 w kolejności WETERAN, KRYTYK, HYPE-MAN], "winner":"player"|"opponent", "summary":"jednozdaniowy werdykt"}`;
    let r;
    try {
      const raw = (await callClaude(system, `Temat: ${topic}\n\nTreść walki:\n\n${battle}`)).replace(/```json|```/g, "").trim();
      r = JSON.parse(raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1));
      if (!Array.isArray(r.judges) || !r.judges.length) throw 0;
    } catch (e) { r = fbJury(); }
    r.mode = "duel";
    r.playerTotal = r.judges.reduce((a, j) => a + (+j.playerScore || 0), 0);
    r.oppTotal = r.judges.reduce((a, j) => a + (+j.oppScore || 0), 0);
    if (r.winner !== "player" && r.winner !== "opponent") r.winner = r.playerTotal >= r.oppTotal ? "player" : "opponent";

    if (ctx.kind === "cup") {
      const won = r.winner === "player";
      setCupDecided(ctx.roundIndex + 1);
      setCupReveal(won ? Math.min(4, ctx.roundIndex + 2) : ctx.roundIndex + 1);
    }
    if (ctx.kind === "ustawka") {
      const g = 8 + Math.floor(Math.random() * 7) + (r.winner === "player" ? 4 : 0);
      setFormaGain(g); setForma((f) => Math.min(30, f + g));
    }
    setJury(r);
    setLoading(false);
  }
  function fbJury() {
    const bonus = Math.round(forma / 3);
    const judges = JUDGES.map((j) => ({
      name: j.name, playerScore: Math.min(50, 30 + Math.floor(Math.random() * 16) + bonus),
      oppScore: 30 + Math.floor(Math.random() * 16), comment: pick(JC),
    }));
    const pt = judges.reduce((a, j) => a + j.playerScore, 0);
    const ot = judges.reduce((a, j) => a + j.oppScore, 0);
    return { judges, winner: pt >= ot ? "player" : "opponent", summary: pt >= ot ? "Ciasno, ale bierzesz tę rundę." : "Rywal był odrobinę celniejszy." };
  }

  /* ---- przejścia ---- */
  function reset(extra) {
    setLog([]); setStepIndex(0); processedRef.current = -1; setJury(null); setInput("");
    setTopic(pick(TOPICS));
    setStage("battle");
  }
  function startElim() {
    const city = ELIM_CITIES[elimIdx];
    setOpponent({ name: "JURY WBW", tag: city, color: C.gold, persona: "" });
    setCtx({ kind: "elim", label: `${city} · ELIMINACJE`, roundIndex: 0, city });
    setScript(elimScript());
    reset();
  }
  function startUstawka() {
    setOpponent(drawAny());
    setCtx({ kind: "ustawka", label: "USTAWKA · POZNAŃSKA LIGA FREESTYLE", roundIndex: 0, city: "" });
    setScript(buildScript(2, 0));
    reset();
  }
  function startCup(round) {
    const fmt = ROUND_FORMAT[round] || ROUND_FORMAT[ROUND_FORMAT.length - 1];
    setOpponent(cupOpps[round]);
    setCtx({ kind: "cup", label: `WBW · ${CUP_ROUNDS[round]}`, roundIndex: round, city: "" });
    setScript(buildScript(fmt.e, fmt.w));
    reset();
  }
  function setupCup() {
    const shuffled = [...NAMES].sort(() => Math.random() - 0.5);
    const strong = shuffled.filter((n) => n.won >= 12);
    const four = (strong.length >= 4 ? strong : shuffled).slice(0, 4).map(buildOpp);
    setCupOpps(four);
    const P = name().toUpperCase();
    const O = four.map((o) => o.name);
    const used = new Set([P, ...O]);
    const f = shuffled.map((n) => n.name.toUpperCase()).filter((nm) => !used.has(nm)).slice(0, 11);
    // ścieżka gracza: 1/8 vs O0, 1/4 vs O1, 1/2 vs O2, finał vs O3.
    // zwycięzca każdej pary to ten, kto pojawia się w kolejnej rundzie.
    setBracket({
      r16: [[P, O[0]], [O[1], f[0]], [O[2], f[1]], [f[2], f[3]], [O[3], f[4]], [f[5], f[6]], [f[7], f[8]], [f[9], f[10]]],
      r8: [[P, O[1]], [O[2], f[2]], [O[3], f[5]], [f[7], f[9]]],
      r4: [[P, O[2]], [O[3], f[7]]],
      rf: [[P, O[3]]],
    });
    setCupRound(0);
    setCupReveal(1);
    setCupDecided(0);
    setPhase("cup");
  }

  function continueAfter() {
    if (ctx.kind === "elim") {
      if (jury.passed) { setupCup(); setStage("bracketIntro"); }
      else if (elimIdx < ELIM_CITIES.length - 1) { setElimIdx(elimIdx + 1); setStage("road"); }
      else { setElimReason("elim"); setStage("eliminated"); }
    } else if (ctx.kind === "ustawka") {
      setStage("road");
    } else {
      const won = jury.winner === "player";
      if (won) {
        if (ctx.roundIndex >= CUP_ROUNDS.length - 1) setStage("champion");
        else { const nr = ctx.roundIndex + 1; setCupRound(nr); startCup(nr); }
      } else { setElimReason("cup"); setStage("eliminated"); }
    }
  }
  function resetJourney() {
    setForma(0); setElimIdx(0); setPhase("elim"); setCupRound(0); setCupOpps([]); setBracket(null);
    setJury(null); setLog([]); setStage("road");
  }

  /* =============================== UI ============================== */
  /* ---------- INTRO ---------- */
  if (stage === "intro") {
    return (
      <Shell>
        <div style={{ paddingTop: 50, paddingBottom: 60 }}>
          <div style={{ textAlign: "center", marginBottom: 26 }}>
            <div style={{ fontFamily: F.display, letterSpacing: 6, color: C.gold, fontSize: 13, fontWeight: 600 }}>KAMPANIA FREESTYLE</div>
            <h1 style={{ fontFamily: F.display, fontWeight: 700, margin: "6px 0 0", fontSize: "clamp(46px,11vw,104px)", lineHeight: .9, textTransform: "uppercase" }}>
              <span style={{ display: "block" }}>DROGA DO</span>
              <span style={{ display: "block", color: "transparent", WebkitTextStroke: `2px ${C.gold}`, textShadow: "0 0 26px rgba(242,182,0,.35)" }}>WBW</span>
            </h1>
          </div>
          <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 14, padding: "18px 20px", marginBottom: 22, fontSize: 14, lineHeight: 1.65, color: C.text }}>
            <b style={{ color: C.gold }}>Eliminacje</b> w 7 miastach — solo wchodzisz na losowany temat (4 wersy), jury daje punkty, a najlepsza <b style={{ color: C.gold }}>16-stka</b> awansuje. Masz 7 podejść.
            Dalej <b style={{ color: C.gold }}>faza pucharowa</b>: 1/8 → 1/4 → 1/2 → finał, a walki rosną z rundą — 1/8 to rywal 8 i Ty 8, od 1/4 dochodzi wymiana 4 na 4 (×4), aż po pełny format w finale. Losuje się temat, a rywal odbija Twoje punchline'y.
            Między eliminacjami możesz wpaść na <b style={{ color: C.poznan }}>ustawkę Poznańskiej Ligi Freestyle</b> i podbić formę.
          </div>
          <div style={{ fontFamily: F.display, fontSize: 11, letterSpacing: 2.5, color: C.muted, marginBottom: 8 }}>TWOJA KSYWA</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, background: C.panel2, border: `1px solid ${C.line}`, borderRadius: 12, padding: "12px 16px" }}>
            <Mic size={22} style={{ color: C.gold, flexShrink: 0 }} />
            <input value={mc} onChange={(e) => setMc(e.target.value)} maxLength={20} placeholder="Wpisz ksywę MC…" className="bf-ta"
              style={{ flex: 1, background: "transparent", border: "none", color: C.text, fontFamily: F.display, fontSize: 26, fontWeight: 600, letterSpacing: 1, textTransform: "uppercase" }} />
          </div>
          <button className="bf-btn" onClick={() => { resetJourney(); }}
            style={{ marginTop: 24, width: "100%", cursor: "pointer", border: "none", borderRadius: 14, padding: "18px",
              background: `linear-gradient(90deg,${C.gold},${C.goldSoft})`, color: "#1a1300", fontFamily: F.display, fontWeight: 700, fontSize: 22, letterSpacing: 2,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 10, boxShadow: "0 10px 30px rgba(242,182,0,.25)" }}>
            <Flame size={22} /> WEJDŹ NA DROGĘ <ChevronRight size={22} />
          </button>
        </div>
      </Shell>
    );
  }

  /* ---------- ROAD ---------- */
  if (stage === "road") {
    const city = ELIM_CITIES[elimIdx];
    return (
      <Shell>
        <div style={{ paddingTop: 40, paddingBottom: 60 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 18, gap: 12, flexWrap: "wrap" }}>
            <div>
              <div style={{ fontFamily: F.display, letterSpacing: 4, color: C.muted, fontSize: 11 }}>DROGA DO WBW · {name().toUpperCase()}</div>
              <h2 style={{ fontFamily: F.display, fontWeight: 700, fontSize: "clamp(26px,7vw,44px)", margin: "2px 0 0", letterSpacing: 1 }}>{city}</h2>
              <div style={{ fontSize: 12, color: C.muted, marginTop: 2 }}>Eliminacja {elimIdx + 1} z {ELIM_CITIES.length} · awansuje top 16</div>
            </div>
            <div style={{ textAlign: "right", minWidth: 150 }}>
              <div style={{ fontFamily: F.display, fontSize: 11, letterSpacing: 1.5, color: C.muted }}>FORMA</div>
              <div style={{ width: 150, height: 8, borderRadius: 6, background: C.line, marginTop: 4, overflow: "hidden" }}>
                <div style={{ width: `${(forma / 30) * 100}%`, height: "100%", background: C.poznan, transition: "width .4s ease" }} />
              </div>
              <div style={{ fontFamily: F.mono, fontSize: 11, color: C.poznan, marginTop: 3 }}>{forma}/30</div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 22, fontFamily: F.display, fontSize: 12, letterSpacing: 1, flexWrap: "wrap" }}>
            <Step active label="ELIMINACJE" />
            <ChevronRight size={16} style={{ color: C.muted }} />
            <Step label="FAZA PUCHAROWA · TOP 16" />
            <ChevronRight size={16} style={{ color: C.muted }} />
            <Step label="FINAŁ WBW" />
          </div>

          <div style={{ display: "grid", gap: 12 }}>
            <button className="bf-card bf-btn" onClick={startElim}
              style={{ textAlign: "left", cursor: "pointer", borderRadius: 14, padding: "18px 20px", color: C.text, background: "rgba(242,182,0,.07)", border: `1px solid ${C.gold}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Trophy size={26} style={{ color: C.gold }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 23, letterSpacing: .5 }}>STAŃ DO ELIMINACJI · {city.replace("WBW ", "")}</div>
                  <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>Solo wejście · 4 wersy na losowany temat · jury punktuje, top 16 awansuje.</div>
                </div>
                <ChevronRight size={22} style={{ color: C.gold }} />
              </div>
            </button>
            <button className="bf-card bf-btn" onClick={startUstawka}
              style={{ textAlign: "left", cursor: "pointer", borderRadius: 14, padding: "18px 20px", color: C.text, background: C.panel2, border: `1px solid ${C.line}`, borderLeft: `4px solid ${C.poznan}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Dumbbell size={24} style={{ color: C.poznan }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 21, letterSpacing: .5, display: "flex", alignItems: "center", gap: 8 }}>
                    USTAWKA W POZNANIU <MapPin size={15} style={{ color: C.poznan }} />
                  </div>
                  <div style={{ fontSize: 13, color: C.muted, marginTop: 2 }}>Poznańska Liga Freestyle · trening 1 na 1. Nie liczy się do kwalifikacji, ale podbija formę.</div>
                </div>
                <ChevronRight size={20} style={{ color: C.muted }} />
              </div>
            </button>
          </div>
          <p style={{ textAlign: "center", color: C.muted, fontSize: 12, marginTop: 20, lineHeight: 1.5 }}>
            Wejdź do top 16, by ruszyć do fazy pucharowej. Jak nie wyjdzie — jedziesz na eliminacje do kolejnego miasta (forma z ustawek pomaga).
          </p>
        </div>
      </Shell>
    );
  }

  /* ---------- BATTLE ---------- */
  if (stage === "battle") {
    const turn = script[stepIndex] || script[script.length - 1];
    const isPlayer = turn && turn.who === "player";
    const lc = input.split("\n").filter((s) => s.trim()).length;
    const accent = ctx.kind === "ustawka" ? C.poznan : C.gold;
    const isElim = ctx.kind === "elim";
    return (
      <Shell>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 0 8px", position: "sticky", top: 0, zIndex: 5, background: `linear-gradient(${C.bg} 80%, transparent)` }}>
          {isElim
            ? <MCBadge name={ctx.city} sub="eliminacje · solo" color={C.gold} align="left" />
            : <MCBadge name={opponent.name} sub={opponent.tag} color={opponent.color} align="left" />}
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            {isElim ? <Award size={18} style={{ color: C.muted }} /> : <Swords size={18} style={{ color: C.muted }} />}
            <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 10, letterSpacing: 1.5, color: accent, marginTop: 2, maxWidth: 150, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{isElim ? "ELIMINACJE" : ctx.label}</div>
          </div>
          <MCBadge name={name()} sub={turn?.phase || ""} color={C.gold} align="right" />
        </div>

        {/* temat */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 10 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: C.panel2, border: `1px solid ${accent}66`, borderRadius: 999, padding: "6px 16px" }}>
            <Hash size={14} style={{ color: accent }} />
            <span style={{ fontFamily: F.display, fontSize: 11, letterSpacing: 1.5, color: C.muted }}>TEMAT</span>
            <span style={{ fontFamily: F.display, fontWeight: 700, fontSize: 15, letterSpacing: .5, color: accent }}>{topic}</span>
          </div>
        </div>

        <div style={{ display: "flex", gap: 5, padding: "0 0 12px", flexWrap: "wrap" }}>
          {script.map((s, i) => {
            const done = i < stepIndex, cur = i === stepIndex;
            const col = s.who === "opp" ? opponent.color : C.gold;
            return <div key={i} style={{ flex: 1, minWidth: 8, height: 4, borderRadius: 3, background: done || cur ? col : C.line, opacity: cur ? 1 : done ? .55 : 1, animation: cur ? "bfpulse 1.2s ease-in-out infinite" : "none" }} />;
          })}
        </div>

        <div ref={scrollRef} style={{ height: "calc(100vh - 320px)", minHeight: 240, overflowY: "auto", display: "flex", flexDirection: "column", gap: 14, padding: "4px 2px 8px" }}>
          {log.length === 0 && !loading && (
            <div style={{ margin: "auto", textAlign: "center", color: C.muted, fontSize: 13 }}>
              {isElim ? `Bit leci. Pokaż jury 4 wersy na temat: ${topic}.` : "DJ puścił bit… rywal zaraz wchodzi."}
            </div>
          )}
          {log.map((m, i) => <Bar key={i} m={m} opp={opponent} you={name()} />)}
          {loading && !isElim && <Typing color={opponent.color} name={opponent.name} />}
        </div>

        <div style={{ paddingBottom: 18 }}>
          {isPlayer ? (
            <div style={{ border: `1px solid ${C.line}`, borderRadius: 14, background: C.panel, borderTop: `3px solid ${accent}`, overflow: "hidden" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px 0" }}>
                <span style={{ fontFamily: F.display, fontWeight: 600, letterSpacing: 1.5, fontSize: 12, color: accent }}>{turn.label.toUpperCase()}</span>
                <span style={{ fontFamily: F.mono, fontSize: 12, color: lc >= turn.lines ? accent : C.muted }}>{lc} / {turn.lines} linijek</span>
              </div>
              <textarea ref={taRef} value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) submitPlayer(); }}
                placeholder={`${turn.topic ? `Nawijaj na temat „${topic}”` : "Odbij rywala"} — ${turn.lines} wersów, każdy w nowej linii\nCtrl/Cmd + Enter = rzuć zwrotkę`}
                className="bf-ta" rows={turn.lines >= 8 ? 7 : 4}
                style={{ width: "100%", boxSizing: "border-box", resize: "none", background: "transparent", border: "none", color: C.text, fontFamily: F.mono, fontSize: 14.5, lineHeight: 1.65, padding: "10px 14px" }} />
              <div style={{ display: "flex", justifyContent: "flex-end", padding: "0 12px 12px" }}>
                <button className="bf-btn" onClick={submitPlayer} disabled={lc === 0}
                  style={{ cursor: lc === 0 ? "not-allowed" : "pointer", border: "none", borderRadius: 10, padding: "11px 22px", fontFamily: F.display, fontWeight: 700, fontSize: 15, letterSpacing: 1,
                    background: lc === 0 ? C.line : accent, color: lc === 0 ? C.muted : "#10120f", display: "flex", alignItems: "center", gap: 8 }}>
                  {isElim ? "ODDAJ WEJŚCIE" : "RZUĆ ZWROTKĘ"} <Send size={15} />
                </button>
              </div>
            </div>
          ) : (
            <div style={{ textAlign: "center", color: C.muted, fontSize: 13, fontFamily: F.display, letterSpacing: 1.5, padding: "16px", border: `1px dashed ${C.line}`, borderRadius: 12 }}>
              {loading ? "RYWAL NAWIJA…" : "RUSZA RYWAL…"}
            </div>
          )}
        </div>
      </Shell>
    );
  }

  /* ---------- BRACKET INTRO ---------- */
  if (stage === "bracketIntro") {
    return (
      <Shell>
        <div style={{ paddingTop: 42, paddingBottom: 60 }}>
          <div style={{ textAlign: "center", marginBottom: 6 }}>
            <Award size={34} style={{ color: C.gold }} />
            <div style={{ fontFamily: F.display, letterSpacing: 4, color: C.muted, fontSize: 12, marginTop: 4 }}>AWANS · TOP 16</div>
            <h2 style={{ fontFamily: F.display, fontWeight: 700, fontSize: "clamp(30px,8vw,56px)", margin: "2px 0 0", color: C.gold, letterSpacing: 1 }}>FAZA PUCHAROWA WBW</h2>
            <div style={{ color: C.muted, fontSize: 14, marginTop: 6 }}>16 najlepszych. Przejdź 1/8, 1/4, 1/2 i finał.</div>
          </div>
          <div style={{ margin: "18px 0 4px" }}>
            <BracketTree bracket={bracket} playerName={name().toUpperCase()} cupOpps={cupOpps} currentRound={0} reveal={cupReveal} decided={cupDecided} />
            <div style={{ textAlign: "center", fontSize: 11, color: C.muted, marginTop: 2 }}>★ Ty · na razie rozlosowana tylko 1/8 — kolejne rundy losują się po wynikach · przesuń w bok</div>
          </div>
          <div style={{ textAlign: "center", fontFamily: F.display, fontSize: 13, letterSpacing: 1, color: C.muted, marginBottom: 4 }}>TWOJE 1/8 FINAŁU</div>
          <div style={{ textAlign: "center", fontFamily: F.display, fontWeight: 700, fontSize: 22, marginBottom: 22 }}>
            {name().toUpperCase()} <span style={{ color: C.muted }}>vs</span> <span style={{ color: cupOpps[0]?.color }}>{cupOpps[0]?.name}</span>
          </div>
          <button className="bf-btn" onClick={() => startCup(0)}
            style={{ width: "100%", cursor: "pointer", border: "none", borderRadius: 14, padding: "17px", background: `linear-gradient(90deg,${C.gold},${C.goldSoft})`, color: "#1a1300",
              fontFamily: F.display, fontWeight: 700, fontSize: 20, letterSpacing: 1.5, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <Flame size={20} /> ZACZNIJ 1/8 FINAŁU <ChevronRight size={20} />
          </button>
        </div>
      </Shell>
    );
  }

  /* ---------- CHAMPION ---------- */
  if (stage === "champion") {
    return (
      <Shell>
        <div style={{ paddingTop: 70, paddingBottom: 70, textAlign: "center" }}>
          <Crown size={56} style={{ color: C.gold }} />
          <div style={{ fontFamily: F.display, letterSpacing: 4, color: C.muted, fontSize: 13, marginTop: 8 }}>MISTRZ WIELKIEJ BITWY WERSÓW</div>
          <h1 style={{ fontFamily: F.display, fontWeight: 700, fontSize: "clamp(40px,10vw,86px)", margin: "4px 0", color: C.gold, textShadow: "0 0 40px rgba(242,182,0,.4)", letterSpacing: 1 }}>{name().toUpperCase()}</h1>
          <div style={{ color: C.text, fontSize: 15, maxWidth: 470, margin: "8px auto 0", lineHeight: 1.6 }}>
            Eliminacje, top 16, 1/8, 1/4, 1/2 i finał — wszystko za tobą. Tytuł WBW jest twój.
          </div>
          <button className="bf-btn" onClick={resetJourney}
            style={{ marginTop: 30, cursor: "pointer", border: "none", borderRadius: 12, padding: "15px 30px", background: `linear-gradient(90deg,${C.gold},${C.goldSoft})`, color: "#1a1300",
              fontFamily: F.display, fontWeight: 700, fontSize: 17, letterSpacing: 1.5, display: "inline-flex", alignItems: "center", gap: 9 }}>
            <RotateCcw size={17} /> NOWA DROGA
          </button>
        </div>
      </Shell>
    );
  }

  /* ---------- ELIMINATED ---------- */
  if (stage === "eliminated") {
    const inCup = elimReason === "cup";
    return (
      <Shell>
        <div style={{ paddingTop: 70, paddingBottom: 70, textAlign: "center" }}>
          <div style={{ fontFamily: F.display, fontSize: 60, color: C.crimson }}>✕</div>
          <div style={{ fontFamily: F.display, letterSpacing: 4, color: C.muted, fontSize: 13, marginTop: 6 }}>KONIEC DROGI</div>
          <h1 style={{ fontFamily: F.display, fontWeight: 700, fontSize: "clamp(30px,8vw,56px)", margin: "4px 0", letterSpacing: 1 }}>
            {inCup ? `ODPADASZ W ${CUP_ROUNDS[ctx.roundIndex]}` : "NIE PRZESZEDŁEŚ ELIMINACJI"}
          </h1>
          <div style={{ color: C.text, fontSize: 15, maxWidth: 460, margin: "6px auto 0", lineHeight: 1.6 }}>
            {inCup
              ? <span><span style={{ color: opponent.color, fontWeight: 700 }}>{opponent.name}</span> okazał się dziś lepszy. Faza pucharowa kończy się tu.</span>
              : "Wszystkie 7 eliminacji za tobą, ale zabrakło do top 16. Tym razem nie wyszło — wróć i spróbuj od nowa."}
          </div>
          <button className="bf-btn" onClick={resetJourney}
            style={{ marginTop: 28, cursor: "pointer", borderRadius: 12, padding: "15px 30px", background: C.panel2, color: C.text, border: `1px solid ${C.line}`,
              fontFamily: F.display, fontWeight: 700, fontSize: 17, letterSpacing: 1.5, display: "inline-flex", alignItems: "center", gap: 9 }}>
            <RotateCcw size={17} /> OD NOWA
          </button>
        </div>
      </Shell>
    );
  }

  /* ---------- RESULT ---------- */
  const elimMode = jury && jury.mode === "elim";
  const won = jury && jury.mode === "duel" && jury.winner === "player";
  const winColor = elimMode ? (jury.passed ? C.gold : C.crimson) : (won ? C.gold : opponent.color);

  let title = "", text = "", btn = "Dalej";
  if (jury && elimMode) {
    if (jury.passed) { title = "AWANS — TOP 16"; text = `Miejsce ${jury.rank} na ${jury.field}. Wchodzisz do fazy pucharowej WBW.`; btn = "Losowanie drabinki"; }
    else if (elimIdx < ELIM_CITIES.length - 1) { title = "POZA TOP 16"; text = `Miejsce ${jury.rank} na ${jury.field}. Nie wystarczyło. Jedziesz na eliminacje do: ${ELIM_CITIES[elimIdx + 1]}.`; btn = "Następne miasto"; }
    else { title = "POZA TOP 16"; text = `Miejsce ${jury.rank} na ${jury.field}. To była ostatnia eliminacja.`; btn = "Zobacz wynik"; }
  } else if (jury) {
    if (ctx.kind === "ustawka") {
      title = won ? "ROZBITE" : "TRENING ZALICZONY";
      text = `Ustawka Poznańskiej Ligi za tobą. Forma +${formaGain}. To rozgrzewka — nie liczy się do kwalifikacji, ale pomoże w eliminacjach.`;
      btn = "Wróć na drogę";
    } else {
      if (won) {
        if (ctx.roundIndex >= CUP_ROUNDS.length - 1) { title = "TYTUŁ!"; text = "Wygrywasz finał. Jesteś mistrzem WBW."; btn = "Odbierz tytuł"; }
        else { title = "AWANS!"; text = `Wchodzisz do rundy: ${CUP_ROUNDS[ctx.roundIndex + 1]}. Następny rywal: ${cupOpps[ctx.roundIndex + 1]?.name}.`; btn = "Dalej"; }
      } else { title = "PORAŻKA"; text = `${opponent.name} bierze tę rundę. Twoja droga kończy się tutaj.`; btn = "Zobacz wynik"; }
    }
  }

  return (
    <Shell>
      <div style={{ paddingTop: 36, paddingBottom: 60 }}>
        <div style={{ textAlign: "center", marginBottom: 4, fontFamily: F.display, letterSpacing: 4, color: C.muted, fontSize: 12 }}>WERDYKT JURY · {ctx.label}</div>
        <div style={{ textAlign: "center", marginBottom: 14, fontFamily: F.display, fontSize: 12, letterSpacing: 1, color: C.gold }}>TEMAT: {topic}</div>

        {!jury ? (
          <div style={{ textAlign: "center", padding: "60px 0" }}>
            <div style={{ fontFamily: F.display, fontSize: 22, letterSpacing: 1, color: C.gold }}>Jurorzy naradzają się…</div>
            <div style={{ marginTop: 14, display: "flex", gap: 6, justifyContent: "center" }}>
              {[0, 1, 2].map((i) => <span key={i} style={{ width: 9, height: 9, borderRadius: 9, background: C.gold, animation: "bfdot 1s ease-in-out infinite", animationDelay: `${i * .15}s` }} />)}
            </div>
          </div>
        ) : (
          <>
            <div style={{ textAlign: "center", padding: "24px 20px", borderRadius: 16, marginBottom: 18,
              background: `linear-gradient(180deg, ${winColor}1c, ${C.panel})`, border: `1px solid ${winColor}`, boxShadow: `0 0 50px ${winColor}22` }}>
              {elimMode
                ? (jury.passed ? <Award size={32} style={{ color: winColor }} /> : <Hash size={30} style={{ color: winColor }} />)
                : (won ? <Crown size={32} style={{ color: winColor }} /> : <Trophy size={30} style={{ color: winColor }} />)}
              {elimMode ? (
                <>
                  <div style={{ fontFamily: F.display, letterSpacing: 3, fontSize: 12, color: C.muted, marginTop: 6 }}>TWOJE WEJŚCIE</div>
                  <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 54, color: winColor, lineHeight: 1 }}>{jury.total}<span style={{ fontSize: 22, color: C.muted }}>/150</span></div>
                  <div style={{ fontSize: 14, color: C.text, marginTop: 4 }}>Miejsce <b style={{ color: winColor }}>{jury.rank}</b> na {jury.field} · top 16 awansuje</div>
                  <div style={{ fontSize: 13, color: C.text, marginTop: 8, fontStyle: "italic", maxWidth: 460, marginInline: "auto" }}>„{jury.summary}”</div>
                </>
              ) : (
                <>
                  <div style={{ fontFamily: F.display, letterSpacing: 3, fontSize: 12, color: C.muted, marginTop: 6 }}>ZWYCIĘZCA RUNDY</div>
                  <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: "clamp(30px,8vw,52px)", color: winColor, lineHeight: 1, marginTop: 2 }}>{won ? name() : opponent.name}</div>
                  <div style={{ fontSize: 14, color: C.text, marginTop: 10, fontStyle: "italic", maxWidth: 480, marginInline: "auto" }}>„{jury.summary}”</div>
                  <div style={{ display: "flex", justifyContent: "center", gap: 26, marginTop: 16, fontFamily: F.display }}>
                    <Score label={name()} val={jury.playerTotal} max={150} color={C.gold} win={won} />
                    <span style={{ alignSelf: "center", color: C.muted, fontWeight: 700 }}>VS</span>
                    <Score label={opponent.name} val={jury.oppTotal} max={150} color={opponent.color} win={!won} />
                  </div>
                </>
              )}
            </div>

            <div style={{ display: "grid", gap: 12 }}>
              {jury.judges.map((j, i) => (
                <div key={i} style={{ background: C.panel, border: `1px solid ${C.line}`, borderRadius: 12, padding: "14px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
                    <span style={{ fontFamily: F.display, fontWeight: 700, fontSize: 16, letterSpacing: 1.5 }}>JUROR · {j.name}</span>
                    <span style={{ fontFamily: F.mono, fontSize: 13 }}>
                      {elimMode
                        ? <span style={{ color: C.gold }}>{j.score}/50</span>
                        : <><span style={{ color: C.gold }}>{j.playerScore}</span><span style={{ color: C.muted }}> : </span><span style={{ color: opponent.color }}>{j.oppScore}</span></>}
                    </span>
                  </div>
                  <div style={{ fontSize: 13.5, color: C.muted, marginTop: 6, lineHeight: 1.5 }}>{j.comment}</div>
                </div>
              ))}
            </div>

            {ctx.kind === "cup" && bracket && (
              <div style={{ marginTop: 18 }}>
                <div style={{ fontFamily: F.display, fontSize: 11, letterSpacing: 2, color: C.muted, marginBottom: 6 }}>DRABINKA WBW</div>
                <BracketTree bracket={bracket} playerName={name().toUpperCase()} cupOpps={cupOpps} currentRound={ctx.roundIndex} reveal={cupReveal} decided={cupDecided} />
              </div>
            )}

            <div style={{ marginTop: 20, padding: "18px 20px", borderRadius: 14, background: C.panel2, border: `1px solid ${winColor}55` }}>
              <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 22, letterSpacing: 1, color: winColor }}>{title}</div>
              <div style={{ fontSize: 14, color: C.text, marginTop: 6, lineHeight: 1.55 }}>{text}</div>
            </div>

            <button className="bf-btn" onClick={continueAfter}
              style={{ marginTop: 16, width: "100%", cursor: "pointer", border: "none", borderRadius: 13, padding: "16px",
                background: `linear-gradient(90deg,${C.gold},${C.goldSoft})`, color: "#1a1300", fontFamily: F.display, fontWeight: 700, fontSize: 18, letterSpacing: 1.5,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 9 }}>
              {btn} <ChevronRight size={19} />
            </button>
          </>
        )}
      </div>
    </Shell>
  );
}

/* ------------------------- pod-komponenty ------------------------- */
function Shell({ children }) {
  return (
    <div style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: F.body, position: "relative", overflow: "hidden" }}>
      <style>{`
        @keyframes bfpulse{0%,100%{opacity:.55}50%{opacity:1}}
        @keyframes bfdot{0%,80%,100%{transform:translateY(0);opacity:.4}40%{transform:translateY(-5px);opacity:1}}
        @keyframes bfin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .bf-msg{animation:bfin .35s ease both}
        .bf-ta::placeholder{color:#5c5c66}
        .bf-ta:focus{outline:none;border-color:${C.gold}!important;box-shadow:0 0 0 3px rgba(242,182,0,.15)}
        .bf-btn:focus-visible{outline:2px solid ${C.gold};outline-offset:2px}
        .bf-card{transition:transform .15s ease,border-color .15s ease,background .15s ease}
        .bf-card:hover{transform:translateY(-3px)}
        .br-wrap{overflow-x:auto}
        .br{display:flex;align-items:stretch}
        .br-col{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;justify-content:space-around}
        .br-match{position:relative;display:flex;align-items:center}
        .br-col-wrap:not(:first-child) .br-match::before{content:'';position:absolute;left:-13px;top:50%;width:13px;height:2px;background:#2a2a33}
        .br-col-wrap:not(:last-child) .br-match::after{content:'';position:absolute;right:-13px;top:50%;width:13px;height:2px;background:#2a2a33}
        @media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
      `}</style>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none",
        background: "radial-gradient(900px 500px at 50% -8%, rgba(242,182,0,.10), transparent 60%), radial-gradient(700px 500px at 50% 120%, rgba(22,199,154,.06), transparent 60%)" }} />
      <div style={{ position: "relative", maxWidth: 940, margin: "0 auto", padding: "0 16px" }}>{children}</div>
    </div>
  );
}
function Step({ label, active }) {
  return (
    <span style={{ padding: "6px 11px", borderRadius: 8, border: `1px solid ${active ? C.gold : C.line}`, background: active ? "rgba(242,182,0,.08)" : "transparent", color: active ? C.gold : C.muted, fontWeight: 600 }}>{label}</span>
  );
}
function MCBadge({ name, sub, color, align }) {
  const right = align === "right";
  return (
    <div style={{ flex: 1, minWidth: 0, textAlign: right ? "right" : "left" }}>
      <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: "clamp(15px,4.4vw,22px)", letterSpacing: 1, color, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
      <div style={{ fontSize: 11, color: C.muted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{sub}</div>
    </div>
  );
}
function Bar({ m, opp, you }) {
  const isOpp = m.who === "opp";
  const color = isOpp ? opp.color : C.gold;
  const who = isOpp ? opp.name : you;
  return (
    <div className="bf-msg" style={{ display: "flex", justifyContent: isOpp ? "flex-start" : "flex-end" }}>
      <div style={{ maxWidth: "82%", background: C.panel, border: `1px solid ${C.line}`, [isOpp ? "borderLeft" : "borderRight"]: `3px solid ${color}`, borderRadius: 12, padding: "11px 14px" }}>
        <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 11, letterSpacing: 1.5, color, marginBottom: 6, textAlign: isOpp ? "left" : "right" }}>{who}</div>
        <div style={{ fontFamily: F.mono, fontSize: 14, lineHeight: 1.7, whiteSpace: "pre-wrap", color: C.text }}>{m.text}</div>
      </div>
    </div>
  );
}
function Typing({ color, name }) {
  return (
    <div className="bf-msg" style={{ display: "flex", justifyContent: "flex-start" }}>
      <div style={{ background: C.panel, border: `1px solid ${C.line}`, borderLeft: `3px solid ${color}`, borderRadius: 12, padding: "12px 16px" }}>
        <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 11, letterSpacing: 1.5, color, marginBottom: 6 }}>{name}</div>
        <div style={{ display: "flex", gap: 5 }}>
          {[0, 1, 2].map((i) => <span key={i} style={{ width: 7, height: 7, borderRadius: 7, background: color, animation: "bfdot 1s ease-in-out infinite", animationDelay: `${i * .15}s` }} />)}
        </div>
      </div>
    </div>
  );
}
function Score({ label, val, max, color, win }) {
  return (
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 11, color: C.muted, letterSpacing: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 130 }}>{label}</div>
      <div style={{ fontWeight: 700, fontSize: 34, color, opacity: win ? 1 : .7, lineHeight: 1.1 }}>{val}</div>
      <div style={{ fontSize: 10, color: C.muted }}>/ {max}</div>
    </div>
  );
}
function BracketTree({ bracket, playerName, cupOpps, currentRound, reveal = 4, decided = 4 }) {
  if (!bracket) return null;
  const rounds = [
    { key: "r16", label: "1/8", data: bracket.r16 },
    { key: "r8", label: "1/4", data: bracket.r8 },
    { key: "r4", label: "1/2", data: bracket.r4 },
    { key: "rf", label: "FINAŁ", data: bracket.rf },
  ];
  const flat = (arr) => arr.reduce((a, m) => a.concat(m), []);
  const nextSet = {
    r16: new Set(flat(bracket.r8)),
    r8: new Set(flat(bracket.r4)),
    r4: new Set(flat(bracket.rf)),
    rf: new Set(),
  };
  const colorMap = {};
  (cupOpps || []).forEach((o) => { colorMap[o.name] = o.color; });
  const colorOf = (nm) => (nm === playerName ? C.gold : colorMap[nm] || C.muted);

  return (
    <div className="br-wrap" style={{ padding: "2px 2px 8px" }}>
      <div className="br" style={{ gap: 26, height: 460, minWidth: 700 }}>
        {rounds.map((r, ri) => {
          const curCol = ri === currentRound;
          const shown = ri < reveal;        // pary rozlosowane
          const isDecided = ri < decided;   // wynik rundy znany
          return (
            <div key={r.key} className="br-col-wrap" style={{ display: "flex", flexDirection: "column", width: r.key === "rf" ? 152 : 138 }}>
              <div style={{ textAlign: "center", fontFamily: F.display, fontSize: 11, letterSpacing: 1.5, color: shown && curCol ? C.gold : C.muted, marginBottom: 8, fontWeight: 700 }}>{r.label}</div>
              <ul className="br-col" style={{ flex: 1 }}>
                {r.data.map((pair, mi) => {
                  if (!shown) {
                    return (
                      <li key={mi} className="br-match">
                        <div style={{ width: "100%", borderRadius: 8, border: `1px dashed ${C.line}`, background: "transparent" }}>
                          <div style={{ padding: "6px 8px", color: C.muted, opacity: .35, fontFamily: F.display, fontSize: 12 }}>—</div>
                          <div style={{ padding: "6px 8px", borderTop: `1px solid ${C.line}`, color: C.muted, opacity: .35, fontFamily: F.display, fontSize: 12 }}>—</div>
                        </div>
                      </li>
                    );
                  }
                  const hasPlayer = pair.indexOf(playerName) !== -1;
                  const highlight = curCol && hasPlayer;
                  return (
                    <li key={mi} className="br-match">
                      <div style={{ width: "100%", borderRadius: 8, overflow: "hidden", background: C.panel,
                        border: `1px solid ${highlight ? C.gold : C.line}`, boxShadow: highlight ? "0 0 0 2px rgba(242,182,0,.22)" : "none" }}>
                        {pair.map((nm, k) => {
                          const win = nextSet[r.key].has(nm);
                          const dim = isDecided && !win && r.key !== "rf";
                          const bold = (isDecided && win) || nm === playerName;
                          const isP = nm === playerName;
                          const col = colorOf(nm);
                          return (
                            <div key={k} style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 8px",
                              borderTop: k === 1 ? `1px solid ${C.line}` : "none",
                              background: isP ? "rgba(242,182,0,.08)" : "transparent",
                              color: col, opacity: dim ? .4 : 1,
                              fontFamily: F.display, fontWeight: bold ? 700 : 500, fontSize: 12, letterSpacing: .3,
                              whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                              <span style={{ width: 5, height: 5, borderRadius: 5, background: col, flexShrink: 0, opacity: isDecided && win ? 1 : .5 }} />
                              <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{isP ? "★ " : ""}{nm}</span>
                            </div>
                          );
                        })}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
        <div className="br-col-wrap" style={{ display: "flex", flexDirection: "column", width: 110 }}>
          <div style={{ textAlign: "center", fontFamily: F.display, fontSize: 11, letterSpacing: 1.5, color: C.muted, marginBottom: 8, fontWeight: 700 }}>MISTRZ</div>
          <ul className="br-col" style={{ flex: 1 }}>
            <li className="br-match">
              <div style={{ width: "100%", borderRadius: 8, border: `1px dashed ${C.line}`, background: C.panel2, padding: "12px 8px", textAlign: "center" }}>
                <Crown size={18} style={{ color: C.gold }} />
                <div style={{ fontFamily: F.display, fontWeight: 700, fontSize: 14, color: C.muted, marginTop: 2 }}>?</div>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
