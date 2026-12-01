import { useState } from 'react'
import './App.css'

const lines = [
  [0, 1, 2], 
  [3, 4, 5],
   [6, 7, 8], 

  [0, 3, 6], 
  [1, 4, 7], 
  [2, 5, 8], 

  [0, 4, 8], 
  [2, 4, 6],           
]

function getWinner(board) {
  for (const [a, b, c] of lines) {
    if (board[a] && 
      board[a] === board[b] 
      && board[a] === board[c]) {
      return board[a]
    }
  }
  return null
}

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isX, setIsX] = useState(true)

  const winner = getWinner(board)
  const isDraw = !winner && board.every(Boolean)

  function handleClick(index) {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = isX ? 'X' : 'O'
    setBoard(newBoard)
    setIsX(!isX)
  }

  function newGame() {
    setBoard(Array(9).fill(null))
    setIsX(true)
  }

  let status = `Player ${isX ? 'X' : 'O'} ki turn`
  if (winner) status = `Player ${winner} jeet gaya! 🎉`
  else if (isDraw) status = 'Match Draw!'

  return (
    <div className='flex min-h-screen items-center justify-center'>
      <div className='bg-red-300 p-6 mx-auto rounded-lg'>
        <h1 className='text-white text-3xl mb-5 text-center font-bold'>Tic Tac Toe</h1>

        <div className='mb-4 text-center font-semibold'>{status}</div>

        <div className='grid grid-cols-3 gap-1 mb-4'>
          {board.map((value, index) => (
            <button
              key={index}
              onClick={() => handleClick(index)}
              className='h-20 w-20 rounded-md bg-yellow-200 text-4xl font-bold cursor-pointer hover:bg-blue-100'
            >
              {value}
            </button>
          ))}
        </div>

        <button
          onClick={newGame}
          className='w-full rounded-md bg-blue-600 py-2 text-black font-semibold cursor-pointer hover:bg-blue-700'
        >
          New Game
        </button>
      </div>
    </div>
  )
}

export default App