import { useState } from "react";
import TodoInput from "../component/TodoInput.jsx";
import {
  actionComplete,
  actionDelete,
  handleInput,
  handleSubmit,
} from "../service/todo-service.js";
import TodoRead from "../component/TodoRead.jsx";
import TodoItem from "../component/TodoItem.jsx";

function TodoPages() {
  const [input, setInput] = useState({ todo: "", kategori: "" });
  const [data, setData] = useState([]);
  const [history, setHistory] = useState([]);

  const styles = {
    page: {
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      backgroundColor: "#f3f4f6",
      fontFamily: "Arial, sans-serif",
    },
    container: {
      display: "flex",
      flexDirection: "row", // kiri - kanan
      gap: "40px",
      width: "100%",
      maxWidth: "1000px",
    },
    left: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    right: {
      flex: 1,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    section: {
      background: "white",
      borderRadius: "12px",
      padding: "20px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Bagian kiri (TodoRead) */}
        <div style={styles.left}>
          <div style={styles.section}>
            <TodoRead heading={"Belum Selesai"}>
              {data.map((d, index) => (
                <TodoItem
                  show={true}
                  buttonText={"✅"}
                  todo={d.todo}
                  kategori={d.kategori}
                  action={() =>
                    actionComplete(index, data, setData, history, setHistory)
                  }
                  key={index}
                  buttonColor={"#28a745"}
                />
              ))}
            </TodoRead>
          </div>

          <div style={styles.section}>
            <TodoRead heading={"Sudah Selesai"}>
              {history.map((data, index) => (
                <TodoItem
                  todo={data.todo}
                  kategori={data.kategori}
                  key={index}
                  show={true}
                  action={() => actionDelete(index, history, setHistory)}
                  buttonText={"❌"}
                  buttonColor={"#dc3545"}
                />
              ))}
            </TodoRead>
          </div>
        </div>

        {/* Bagian kanan (Input) */}
        <div style={styles.right}>
          <div style={styles.section}>
            <TodoInput
              inputHandler={(e) => handleInput(e, input, setInput)}
              submitHandler={(e) =>
                handleSubmit(e, input, setInput, data, setData)
              }
              value={input}
            />
          </div>
        </div>
      </div>
    </div>
  );
}


export default TodoPages;
