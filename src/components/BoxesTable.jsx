export default function BoxesTable({ data }) {
  return (
    <div style={{
      background: "white",
      padding: 10,
      borderRadius: 10,
      overflowX: "auto"
    }}>
      <h3>Boxes</h3>

      <table border="1" cellPadding="5" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead style={{ background: "#eee" }}>
          <tr>
            <th>Romaneio</th>
            <th>Identificação</th>
            <th>Lotes</th>
            <th>Pacotes</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data.map((r, i) => (
            <tr key={i}>
              <td>{r.Romaneio || "-"}</td>
              <td>{r["Identif Rom."] || "-"}</td>
              <td>{r.Lotes || "-"}</td>
              <td>{r.Pacotes || "-"}</td>
              <td>{r["Sit Coleta"] || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}