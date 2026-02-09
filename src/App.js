// #region Императивный стиль

import logo from "./logo.svg";
import "./App.css";
import { createElement } from "react";

// #endregion Императивный стиль

// #region Декларативный стиль

export const App = () => {
  const year = new Date().getFullYear();

  return createElement(
    "div",
    { className: "App" },
    createElement(
      "header",
      { className: "App-header" },
      createElement("img", { className: "App-logo", src: logo, alt: "logo" }),
      createElement(
        "p",
        null,
        "Edit ",
        createElement("code", null, "src/App.js"),
        " and save to reload",
      ),
      createElement(
        "a",
        {
          className: "App-link",
          href: "https://reactjs.org",
          target: "_blank",
          rel: "noopener noreferrer",
        },
        "Learn React",
      ),
      createElement("p", null, year),
    ),
  );
};

// #endregion Декларативный стиль
