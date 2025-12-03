import { useState, useEffect } from "react";

function App() {
  const [items, setItems] = useState([{ name: "", price: "", discount: "" }]);
  const [budget, setBudget] = useState("");
  const [aiMessage, setAiMessage] = useState("");

  const handleChange = (index, field, value) => {
    const newItems = [...items];
    newItems[index][field] = value;
    setItems(newItems);
  };

  const handleDelete = (index) => {
    const newItems = [...items];
    newItems.splice(index, 1);
    setItems(newItems.length === 0 ? [{ name: "", price: "", discount: "" }] : newItems);
  };

  useEffect(() => {
    const lastItem = items[items.length - 1];
    if (lastItem.name !== "" || lastItem.price !== "" || lastItem.discount !== "") {
      setItems([...items, { name: "", price: "", discount: "" }]);
    }
  }, [items]);

  const total = items.reduce((sum, item) => {
    const price = parseFloat(item.price) || 0;
    const discount = parseFloat(item.discount) || 0;
    const finalPrice = price * (1 - discount / 100); 
    return sum + finalPrice;
  }, 0);

  useEffect(() => {
    const b = parseFloat(budget);
    if (isNaN(b) || b <= 0) {
      setAiMessage("");
      return;
    }

    if (total <= b) {
      setAiMessage(`Totali është brenda buxhetit (${b}€).`);
    } else {
      const overAmount = total - b;
      let suggestion = items
        .filter((item) => parseFloat(item.price) > 0)
        .sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
        .map((item) => item.name)
        .join(", ");

      setAiMessage(
        `⚠️ Totali (${total.toFixed(2)}€) kalon buxhetin tënd (${b}€)! Mund të konsiderosh të heqësh ose ulësh këto produkte: ${suggestion}`
      );
    }
  }, [total, budget, items]);

  return (
    <div className="min-h-screen bg-green-100 flex flex-col items-center p-4">
      <h1 className="text-3xl font-bold text-green-900 mb-4">
        Shopping Notepad + AI Agent
      </h1>

      <div className="w-full max-w-md mb-4">
        <input
          type="number"
          placeholder="Vendos buxhetin €"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          className="w-full p-2 text-lg border-2 border-green-400 rounded bg-green-50 outline-none"
        />
      </div>

      <div className="w-full max-w-md bg-green-50 p-4 rounded-lg shadow-lg">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center mb-2 border-b-2 border-green-300 pb-1 gap-2">
            <input
              type="text"
              placeholder="Product name"
              value={item.name}
              onChange={(e) => handleChange(idx, "name", e.target.value)}
              className="flex-1 bg-green-50 text-green-900 font-mono text-lg outline-none"
            />
            <input
              type="number"
              placeholder="Price $"
              value={item.price}
              onChange={(e) => handleChange(idx, "price", e.target.value)}
              className="w-20 bg-green-50 text-green-900 font-mono text-lg outline-none"
            />
            <input
              type="number"
              placeholder="% Discount"
              value={item.discount}
              onChange={(e) => handleChange(idx, "discount", e.target.value)}
              className="w-16 bg-green-50 text-green-900 font-mono text-lg outline-none"
            />
            {(item.name || item.price || item.discount) && (
              <button
                onClick={() => handleDelete(idx)}
                className="ml-2 text-red-500 font-bold hover:text-red-700"
              >
                ×
              </button>
            )}
          </div>
        ))}

        <h2
          className={`mt-4 text-2xl font-bold ${
            total > parseFloat(budget || 0) ? "text-red-600" : "text-green-900"
          }`}
        >
          Total: ${total.toFixed(2)}
        </h2>
      </div>

      {aiMessage && (
        <div className="mt-6 w-full max-w-md bg-white p-4 rounded-lg shadow-md border border-green-300">
          <h3 className="font-bold text-green-800 mb-2">AI Agent:</h3>
          <p className="text-green-900">{aiMessage}</p>
        </div>
      )}
    </div>
  );
}

export default App;
