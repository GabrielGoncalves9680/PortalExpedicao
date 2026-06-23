export default function StatusLegend() {
  const box = {
    display: "flex",
    gap: 10,
    marginBottom: 10
  };

  const item = (color, label) => (
    <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
      <div style={{ width: 15, height: 15, background: color }} />
      <span>{label}</span>
    </div>
  );

  return (
    <div style={box}>
      {item("green", "Finalizado")}
      {item("orange", "Em coleta")}
      {item("red", "Atraso")}
      {item("gray", "Pendente")}
    </div>
  );
}