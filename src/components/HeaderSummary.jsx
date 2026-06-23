export default function HeaderSummary({ data }) {
  const total = data.length;
  const finalizados = data.filter(r => (r["Sit Coleta"] || "").toString().includes("100")).length;

  return (
    <div style={{
      display: "flex",
      gap: 10,
      marginTop: 10,
      marginBottom: 10
    }}>
      <div style={cardStyle}>
        <h4>Total Boxes</h4>
        <h2>{total}</h2>
      </div>

      <div style={cardStyle}>
        <h4>Finalizados</h4>
        <h2>{finalizados}</h2>
      </div>

      <div style={cardStyle}>
        <h4>Pendentes</h4>
        <h2>{total - finalizados}</h2>
      </div>
    </div>
  );
}

const cardStyle = {
  background: "white",
  padding: 15,
  borderRadius: 10,
  flex: 1,
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};