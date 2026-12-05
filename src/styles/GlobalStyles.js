import { createGlobalStyle } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  * { box-sizing: border-box; }
  body {
    margin: 0;
    min-width: 320px;
    background: #f8f6fc;
    color: #24213b;
    font-family: 'Inter', sans-serif;
  }
  button, input, select { font: inherit; }
  ::-webkit-scrollbar { width: 7px; height: 7px; }
  ::-webkit-scrollbar-thumb { background: #d9cce6; border-radius: 10px; }
`;