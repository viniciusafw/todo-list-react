import { useState, useEffect } from "react"

function App() {
  const [tarefas, setTarefas] = useState(() => {
    const salvo = localStorage.getItem("tarefas")
    return salvo ? JSON.parse(salvo) : []
  })

  const [texto, setTexto] = useState("")

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas))
  }, [tarefas])

  function adicionar() {
    if (texto.trim() === "") return
    setTarefas([...tarefas, { texto: texto, feita: false }])
    setTexto("")
  }

  function toggle(i) {
    const nova = [...tarefas]
    nova[i].feita = !nova[i].feita
    setTarefas(nova)
  }

  function deletar(i) {
    const nova = tarefas.filter((_, index) => index !== i)
    setTarefas(nova)
  }

  const feitas = tarefas.filter(t => t.feita).length

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-16 px-4">
      <div className="bg-white rounded-2xl shadow-md w-full max-w-md p-6">

        {/* Cabeçalho */}
        <h1 className="text-3xl font-bold text-gray-800 mb-1">Minhas tarefas</h1>
        {tarefas.length > 0 && (
          <p className="text-sm text-gray-400 mb-5">
            {feitas} de {tarefas.length} concluída(s)
          </p>
        )}

        {/* Input */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && adicionar()}
            placeholder="Adicionar tarefa..."
            className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400 bg-gray-50"
          />
          <button
            onClick={adicionar}
            className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium px-5 py-2 rounded-xl transition-colors"
          >
            Adicionar
          </button>
        </div>

        {/* Lista */}
        {tarefas.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">📋</p>
            <p className="text-gray-400 text-sm">Nenhuma tarefa ainda.<br/>Adicione uma acima!</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-2">
            {tarefas.map((tarefa, i) => (
              <li
                key={i}
                className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3 group"
              >
                <input
                  type="checkbox"
                  checked={tarefa.feita}
                  onChange={() => toggle(i)}
                  className="w-4 h-4 cursor-pointer accent-blue-500 flex-shrink-0"
                />
                <span className={`flex-1 text-sm ${tarefa.feita ? "line-through text-gray-300" : "text-gray-700"}`}>
                  {tarefa.texto}
                </span>
                <button
                  onClick={() => deletar(i)}
                  className="text-gray-300 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100 text-lg leading-none"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}

      </div>
    </div>
  )
}

export default App