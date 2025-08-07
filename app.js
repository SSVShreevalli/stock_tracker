const stocks = [
  { name: "TATA Motors", price: "₹894.40", change: "+1.3%" },
  { name: "HDFC Bank", price: "₹1572.60", change: "-0.6%" },
  { name: "Infosys", price: "₹1458.00", change: "+0.9%" },
  { name: "Reliance", price: "₹2530.10", change: "-0.4%" }
];

function App() {
  return (
    React.createElement("div", null,
      React.createElement("header", null, "My Stock Tracker"),
      React.createElement("div", { className: "container" },
        stocks.map((stock, index) =>
          React.createElement("div", { className: "stock-card", key: index },
            React.createElement("div", { className: "stock-name" }, stock.name),
            React.createElement("div", { className: "price" }, stock.price),
            React.createElement("div", {
              className: `change ${stock.change.startsWith('+') ? 'positive' : 'negative'}`
            }, stock.change)
          )
        )
      )
    )
  );
}

ReactDOM.render(
  React.createElement(App),
  document.getElementById('root')
);

const toggleButton = document.getElementById("darkModeToggle");

toggleButton.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  // Update button text based on mode
  const isDark = document.body.classList.contains("dark-mode");
  toggleButton.innerText = isDark ? "☀️ Toggle Bright Mode" : "🌙 Toggle Dark Mode";
});
