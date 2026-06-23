export default function PositionOverview({ data }) {
  return (
    <div style={{
      background: "white",
      padding: 10,
      borderRadius: 10,
      marginBottom: 10
    }}>
      <h3>Posição Geral</h3>
      <table width="100%">
        <thead>
          <tr>
            <th>Situação</th>
            <th>Romaneios</th>
            <th>Cúbico</th>
            <th>Saldo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>LOGÍSTICA</td>
            <td>{data.length}</td>
            <td>-</td>
            <td>-</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}