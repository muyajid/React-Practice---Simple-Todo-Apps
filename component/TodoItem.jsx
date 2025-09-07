function TodoItem({ todo, kategori, action, show, buttonText, buttonColor }) {
  const styles = {
    container: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px",
      margin: "8px 0",
      border: "1px solid #ddd",
      borderRadius: "8px",
      backgroundColor: "#f9f9f9",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    },
    valueContainer: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },
    text: {
      margin: 0,
      fontSize: "14px",
      color: "#333",
    },
    actionContainer: {
      display: "flex",
      alignItems: "center",
    },
    button: {
      padding: "6px 12px",
      border: "none",
      borderRadius: "6px",
      backgroundColor: buttonColor,
      color: "#fff",
      cursor: "pointer",
      fontSize: "14px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.valueContainer}>
        <p style={styles.text}>{todo}</p>
        <p style={{ ...styles.text, color: "#666", fontSize: "12px" }}>{kategori}</p>
      </div>
      <div style={styles.actionContainer}>
        {show && (
          <button style={styles.button} onClick={action}>
            {buttonText}
          </button>
        )}
      </div>
    </div>
  );
}

export default TodoItem;
