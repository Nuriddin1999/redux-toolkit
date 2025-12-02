import "./App.css"
import { Counter } from "./features/counter/Counter"
import { Quotes } from "./features/quotes/Quotes"
import { useDispatch, useSelector } from "react-redux"

import logo from "./logo.svg"
import { toggleTheme, toggleColor } from "./features/theme/themeSlice"
import { RootState } from "./app/store"
import { Button } from "./Button/Button"

const App = () => {
  const themeColor = useSelector((state:RootState) => state.theme)
  const dispatch = useDispatch()

  const handleClick = () => {
    dispatch(toggleTheme(themeColor.backgroundColor === "black" ? "white" : "black"))
    dispatch(toggleColor(themeColor.color === "white" ? "black" : "white"))
  }

  return (
    <div className="App">
      <header className="App-header" style={{ backgroundColor: themeColor.backgroundColor, color: themeColor.color }}>
        <Button onClick={handleClick} />
        <img src={logo} className="App-logo" alt="logo" />
        <Counter />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <Quotes />
        <span>
          <span>Learn </span>
          <a
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            React
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://redux.js.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Redux
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://redux-toolkit.js.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Redux Toolkit
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://react-redux.js.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            React Redux
          </a>
          ,<span> and </span>
          <a
            className="App-link"
            href="https://reselect.js.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            Reselect
          </a>
        </span>
      </header>
    </div>
  )
}

export default App
