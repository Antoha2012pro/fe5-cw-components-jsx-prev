const RecipeInfo = ({ icon: Icon, text }) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        backgroundColor: "#f5f5f5",
        borderRadius: "12px",
        padding: "8px 12px",
      }}
    >
      <Icon size={18} />
      <span style={{ fontSize: "14px", fontWeight: 500 }}>{text}</span>
    </div>
  );
};

export default RecipeInfo;