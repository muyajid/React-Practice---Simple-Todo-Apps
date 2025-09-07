function TodoRead({ children, heading }) {
  const styles = {
    container: {
      maxWidth: "500px",
      margin: "20px auto",
      padding: "16px",
      border: "1px solid #ddd",
      borderRadius: "10px",
      backgroundColor: "#fafafa",
      boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    },
    heading: {
      fontSize: "20px",
      fontWeight: "bold",
      color: "#333",
      marginBottom: "12px",
      textAlign: "center",
    },
    list: {
      listStyleType: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: "8px",
    },
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>{heading}</h1>
      <ul style={styles.list}>{children}</ul>
    </div>
  );
}

export default TodoRead;
