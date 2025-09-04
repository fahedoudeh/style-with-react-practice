import { StrictMode } from "react";
import {createRoot} from "react-dom/client";
import App from "./App.jsx";
import "./index.css";


const hour = new Date().getHours();
console.log(hour)


let greeting;
const customStyle = {
   color: ""
}

if (hour >= 0 && hour <= 11) {
  customStyle.color = "red"
  greeting = "Good Morning!"
} else if (hour >= 12 && hour <= 17) {
  customStyle.color = "green"
  greeting = "Good Afternoon!"
} else if (hour >= 18 && hour <= 23) {
  customStyle.color = "blue"
  greeting = "Good night!"
}
 





createRoot(document.getElementById("root")).render(
  <StrictMode>
    <div>
      <h1 className="heading" style={customStyle}>{greeting}</h1>
    </div>
  </StrictMode>
)