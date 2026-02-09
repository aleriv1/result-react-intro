// #region Императивный стиль

import logo from "./logo.svg";
import "./App.css";

// #endregion Императивный стиль

// #region Декларативный стиль

export const App = () => {
  const year = new Date().getFullYear();

  return (
    <div className="App">
      <header className="App-header">
        <h1>Alena</h1>
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <p>{year}</p>
      </header>
    </div>
  );
};

// #endregion Декларативный стиль
