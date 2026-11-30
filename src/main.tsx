import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import "./i18n"
import "./index.css"
import App from "./App"

const root = document.getElementById("root")!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The build puts the page in the HTML. Keep it: a new render makes the page flash.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
