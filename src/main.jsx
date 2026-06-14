import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/js/dist/dropdown';
import 'bootstrap-icons/font/bootstrap-icons.css';


const root = document.getElementById('root');
root.replaceChildren();

createRoot(root).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
