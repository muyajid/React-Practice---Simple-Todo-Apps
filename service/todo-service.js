const handleInput = (e, prevData, setData) => {
  setData({ ...prevData, [e.target.name]: e.target.value });
};
const handleSubmit = (e, prevInput, setInput, prevData, setData) => {
  e.preventDefault();
  if (prevInput.todo == "" || prevInput.kategori == "") {
    alert(`Missing required body fields`);
    return;
  }
  setData([...prevData, prevInput]);
  setInput({ todo: "", kategori: "" });
};
const actionComplete = (i, prevData, setData, history, setHistory) => {
    setData(prevData.filter((_,index) => index !== i));
    setHistory([...history, prevData[i]]);
};
const actionDelete = (i, prevData, setHistory) => {
    setHistory(prevData.filter((_,index) => index !== i));
}
export {
    handleInput,
    handleSubmit,
    actionComplete,
    actionDelete
}