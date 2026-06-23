import { useState } from "react";
import * as XLSX from "xlsx";

import HeaderSummary from "./components/HeaderSummary";
import StatusLegend from "./components/StatusLegend";
import BoxesTable from "./components/BoxesTable";
import PositionOverview from "./components/PositionOverview";

export default function App() {
  const [rows, setRows] = useState([]);

  function handleFile(e) {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const wb = XLSX.read(data, { type: "array" });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);
      setRows(json);
    };

    reader.readAsArrayBuffer(file);
  }

  return (
    <div style={{ fontFamily: "Arial", background: "#f4f4f4", minHeight: "100vh" }}>
      <div style={{ padding: 10, background: "#8b0000", color: "white" }}>
        <h2>WMS - Visão Geral Expedição</h2>
      </div>

      <div style={{ padding: 10 }}>
        <input type="file" onChange={handleFile} />

        <HeaderSummary data={rows} />
        <StatusLegend />
        <PositionOverview data={rows} />
        <BoxesTable data={rows} />
      </div>
    </div>
  );
}