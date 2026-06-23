import React from "react";
import ReactDOM from "react-dom/client";

const quote = "Смысл жизни в том, чтобы жить, а не существовать";

const element = React.createElement(
  "h3",
  null,
  quote + " ©"
);

ReactDOM.createRoot(document.getElementById("root")).render(element);