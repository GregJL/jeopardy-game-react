import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Jeopardy!</h1>

    <button id="play">
        {/*-- When the game ends, update the text. --*/}
      Start the Game!
    </button>

    <section>
      <div id="active-clue">
        {/* When a clue is clicked, show the question here. */}
        {/* When a question is clicked, show the answer here. */}
        {/* When the game ends, show it here. */}
      </div>
      <table id="jeopardy-board">
        <thead>
          <tr id="categories">
            {/* For each category, append a th element here. */}
          </tr>
        </thead>
        <tbody>
          <tr id="clues">
            {/* For each category, append a td elements here. */}
            {/* For each clue in a category, append a tr element to the corresponding td. */}
          </tr>
        </tbody>
      </table>

    </section>

    <div
        id="spinner"
        class="disabled"
    >
      <i class="fa fa-spin fa-spinner"></i>
    </div>
    </>
  )
}

export default App
