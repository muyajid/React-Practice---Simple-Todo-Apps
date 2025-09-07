function TodoInput({ submitHandler, value, inputHandler }) {
  const styles = {
    container: {
      width: "100%",
      maxWidth: "480px",
      margin: "0 auto",
      padding: "24px",
      borderRadius: "12px",
      backgroundColor: "#fff",
      boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "18px",
    },
    group: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
    },
    label: {
      fontSize: "14px",
      fontWeight: "600",
      color: "#333",
    },
    input: {
      width: "500",
      padding: "10px 14px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "14px",
      outline: "none",
      transition: "all 0.2s ease",
    },
    select: {
      width: "500",
      padding: "10px 14px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "14px",
      outline: "none",
      backgroundColor: "#fff",
      transition: "all 0.2s ease",
    },
    button: {
      width: "500",
      padding: "12px",
      border: "none",
      borderRadius: "8px",
      backgroundColor: "#007bff",
      color: "#fff",
      fontSize: "15px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "background-color 0.2s ease",
    },
  };

  return (
    <div style={styles.container}>
      <form style={styles.form} onSubmit={submitHandler}>
        <div style={styles.group}>
          <label style={styles.label} htmlFor="todo">
            Todo
          </label>
          <input
            style={styles.input}
            type="text"
            id="todo"
            placeholder="Masukkan todo..."
            value={value.todo}
            name="todo"
            onChange={inputHandler}
            onFocus={(e) => (e.target.style.borderColor = "#007bff")}
            onBlur={(e) => (e.target.style.borderColor = "#ccc")}
          />
        </div>

        <div style={styles.group}>
          <label style={styles.label} htmlFor="kategori">
            Kategori
          </label>
          <select
            style={styles.select}
            name="kategori"
            id="kategori"
            value={value.kategori}
            onChange={inputHandler}
            onFocus={(e) => (e.target.style.borderColor = "#007bff")}
            onBlur={(e) => (e.target.style.borderColor = "#ccc")}
          >
            <option value="">Pilih kategori</option>
            <option value="personal">Personal</option>
            <option value="work">Work</option>
            <option value="study">Study</option>
          </select>
        </div>

        <button
          style={styles.button}
          type="submit"
          onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#007bff")}
        >
          Create Todo
        </button>
      </form>
    </div>
  );
}

export default TodoInput;
