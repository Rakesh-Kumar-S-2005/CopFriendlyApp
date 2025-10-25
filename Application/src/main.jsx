import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { ChakraProvider, Box,extendTheme} from "@chakra-ui/react";
import "./index.css";
import App from "./App.jsx";
import {BrowserRouter} from "react-router-dom"

// Create a theme (can be empty or customized)
const theme = extendTheme({});

createRoot(document.getElementById("root")).render(
  
     <BrowserRouter>
    <ChakraProvider theme={theme}>
      <App />
    </ChakraProvider>
    </BrowserRouter>

);