let dados = [];

/* =========================
   CARREGAR EXCEL
========================= */
async function carregarExcel() {

    try {
        const res = await fetch("data/Painel.xlsx");
        if (!res.ok) throw new Error("Arquivo não encontrado");

        const buffer = await res.arrayBuffer();
        const wb = XLSX.read(buffer, { type: "array" });

        const sheet = wb.Sheets[wb.SheetNames[0]];

        const raw = XLSX.utils.sheet_to_json(sheet, {
            header: 1,
            defval: ""
        });

        const headers = raw[0];

        dados = raw.slice(1).map(row => {
            let obj = {};

            headers.forEach((h, i) => {
                obj[normalizar(h)] = row[i] ?? "";
            });

            return obj;
        });

        render();

    } catch (err) {
        console.error(err);
        alert("Erro ao carregar Excel");
    }
}

/* =========================
   NORMALIZAR
========================= */
function normalizar(t) {
    return String(t || "")
        .toUpperCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\./g, "")
        .trim();
}

/* =========================
   PEGAR VALOR
========================= */
function v(row, key) {
    return row[normalizar(key)] ?? "";
}

/* =========================
   NÚMERO
========================= */
function num(x) {
    return Number(String(x).replace(",", ".")) || 0;
}

/* =========================
   DATA
========================= */
function parseData(v) {
    if (!v) return null;

    if (typeof v === "number") {
        return new Date((v - 25569) * 86400 * 1000);
    }

    if (typeof v === "string") {
        const [d, t] = v.split(" ");
        const [dd, mm, yyyy] = (d || "").split("/");
        const [hh, mi] = (t || "00:00").split(":");

        return new Date(
            Number(yyyy),
            Number(mm) - 1,
            Number(dd),
            Number(hh),
            Number(mi)
        );
    }

    const dt = new Date(v);
    return isNaN(dt) ? null : dt;
}

/* =========================
   TEMPO
========================= */
function tempo(inicio, cub, col) {

    const start = parseData(inicio);
    if (!start) return "";

    const c1 = num(cub);
    const c2 = num(col);

    if (c1 === c2 && c1 !== 0) return "FINALIZADO";

    const diff = Date.now() - start.getTime();
    if (diff < 0) return "0m";

    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);

    return `${d}d ${h}h ${m}m`;
}

/* =========================
   STATUS LINHA
========================= */
function statusLinha(r) {

    const inicio = parseData(v(r,"Dt. Inicio"));
    const fim = parseData(v(r,"FIM PREV"));

    const c1 = num(v(r,"CÚBICO"));
    const c2 = num(v(r,"CÚBICO COL."));

    if (c1 === c2 && c1 !== 0) return "row-finalizado";

    if (fim && fim < new Date()) return "row-atrasado";

    if (inicio) return "row-ativo";

    return "";
}

/* =========================
   RENDER
========================= */
function render() {
    kpis();
    tabela();
}

/* =========================
   KPI
========================= */
function kpis() {

    const total = dados.length;

    const coleta = dados.reduce((a,b)=>a+num(v(b,"COLETADO (%)")),0)/total;

    const cubico = dados.reduce((a,b)=>a+num(v(b,"CÚBICO")),0);

    const atrasados = dados.filter(r => {
        const fim = parseData(v(r,"FIM PREV"));
        return fim && fim < new Date();
    }).length;

    document.getElementById("kpis").innerHTML = `
        <div class="kpi-card"><div class="kpi-title">ROMANEIOS</div><div class="kpi-value">${total}</div></div>
        <div class="kpi-card"><div class="kpi-title">COLETA MÉDIA</div><div class="kpi-value">${coleta.toFixed(1)}%</div></div>
        <div class="kpi-card"><div class="kpi-title">CÚBICO</div><div class="kpi-value">${cubico.toFixed(2)}</div></div>
        <div class="kpi-card"><div class="kpi-title">ATRASADOS</div><div class="kpi-value">${atrasados}</div></div>
    `;
}

/* =========================
   TABELA (CORRIGIDA)
========================= */
function tabela() {

    document.getElementById("tableBody").innerHTML = dados.map(r => `
        <tr class="${statusLinha(r)}">

            <td>${v(r,"ROMANEIO")}</td>
            <td>${v(r,"IDENTIF ROM")}</td>
            <td>${v(r,"COLETADO (%)")}%</td>
            <td>${v(r,"BOX (%)")}%</td>
            <td>${v(r,"CRG (%)")}%</td>
            <td>${num(v(r,"CÚBICO")).toFixed(2)}</td>
            <td>${num(v(r,"CÚBICO COL.")).toFixed(2)}</td>
            <td>${format(v(r,"Dt. Inicio"))}</td>
            <td>${format(v(r,"FIM PREV"))}</td>
            <td>${tempo(
                v(r,"Dt. Inicio"),
                v(r,"CÚBICO"),
                v(r,"CÚBICO COL.")
            )}</td>

        </tr>
    `).join("");
}

/* =========================
   FORMAT DATA
========================= */
function format(v) {
    const d = parseData(v);
    if (!d) return "";

    return `${String(d.getDate()).padStart(2,"0")}/${String(d.getMonth()+1).padStart(2,"0")}/${d.getFullYear()} ${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
}

carregarExcel();