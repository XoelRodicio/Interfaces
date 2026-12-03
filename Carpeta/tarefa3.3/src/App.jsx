import { useState } from "react"
import './styles.css'
import './bootstrap.min.css';

function Header() {
  return (
    <nav className="navbar lg:navbar-expand py-3" style={{ backgroundColor: "#1f3a5f" }}>
      <div className="container-fluid justify-content-center">
        <a className="navbar-brand me-0 text-white" href="#">AS MIÑAS TAREFAS</a>
      </div>
  </nav>
  )
}

function Formulario({ onAnhadir }) {
  const [texto, setTexto] = useState("")

  function handleClick() {
    if (texto === "") {
      return
    }
    onAnhadir(texto)
    setTexto("")
  }

  return (
    <div className="bg-white">
      <h2>Novas tarefas</h2>
      <div className="form-field">
        <input
          type="text"
          className="form-control bg-white"
          placeholder="Escribe aquí unha nova tarefa..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <p></p>
      </div>
      <button className="btn btn-primary" onClick={handleClick}>
        Engadir tarefa
      </button>
    </div>
  )
}

function FiltroTarefas({ filtro, onCambiarFiltro }) {
  return (
    <div className="seccion">
      <h2>Filtrar</h2>
      <label>
        <input type="radio" className="radio" checked={filtro === "todas"} onChange={() => onCambiarFiltro("todas")} />
        Todas
      </label>
      <label>
        <input type="radio" className="radio" checked={filtro === "pendentes"} onChange={() => onCambiarFiltro("pendentes")} />
        Pendentes
      </label>
      <label>
        <input type="radio" className="radio" checked={filtro === "completadas"} onChange={() => onCambiarFiltro("completadas")} />
        Completadas
      </label>
    </div>
  )
}

function ElementoTarefa({ tarefa, onCompletar, onEliminar }) {
  return (
    <div className="elemento">
      <label className={tarefa.completada ? "completada" : ""}>
        <input type="checkbox"  id="check" class="check" checked aria-label="..." checked={tarefa.completada} onChange={() => onCompletar(tarefa.id)} />
        {tarefa.texto}
        {tarefa.completada ? " (Completada)" : " (Pendente)"}
      </label>
      <button className="btn" onClick={() => onEliminar(tarefa.id)}>Eliminar tarefa</button>
    </div>
  )
}

function ListaTarefas({ tarefas, onCompletar, onEliminar }) {
  return (
    <div className="lista">
      {tarefas.map((tarefa) => (
        <ElementoTarefa
          key={tarefa.id}
          tarefa={tarefa}
          onCompletar={onCompletar}
          onEliminar={onEliminar}
        />
      ))}
    </div>
  )
}

function ResumenTarefas({ total, pendentes, completadas }) {
  return (
    <div className="resumen">
      Resumo: Total: {total} | Pendentes: {pendentes} | Completadas: {completadas}
    </div>
  )
}

export default function App() {
  const [tarefas, setTarefas] = useState([
    { id: 1, texto: "Estudiar JavaScript", completada: false },
    { id: 2, texto: "Dar de comer al pez", completada: false },
    { id: 3, texto: "Comer una Didi Burguer", completada: true },
  ])
  const [filtro, setFiltro] = useState("todas")

  function engadirTarefa(texto) {
    const novasTarefas = tarefas.slice()
    novasTarefas.push({ 
      id: tarefas.length + 1, 
      texto: texto, 
      completada: false })
    setTarefas(novasTarefas)
  }

  const completarTarefa = (id) => {
  setTarefas(
    tarefas.map((tarea) => {
      return tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea;
    })
  )
}

  function eliminarTarefa(id) {
    setTarefas(
      tarefas.filter((tarea) => {
        return tarea.id !== id;
      })
    )
  }

  const total = tarefas.length

  const completadas = tarefas.filter((tarea) => {
    return tarea.completada
  }).length

  const pendentes = total - completadas

  let tarefasVisibles = tarefas

  if (filtro === "pendentes") {
    tarefasVisibles = tarefas.filter((tarea) => {
      return !tarea.completada;
    })
  } else if (filtro === "completadas") {
    tarefasVisibles = tarefas.filter((tarea) => {
      return tarea.completada;
    })
  }


  let mensaje = null
  if (tarefasVisibles.length === 0) {
    mensaje = <div className="vacia">Non hai tarefas {filtro === "todas" ? "" : filtro}</div>
  }

  return (
    <div className="app">
      <Header />
      <Formulario onAnhadir={engadirTarefa} />
      <FiltroTarefas filtro={filtro} onCambiarFiltro={setFiltro} />
      <div className="seccion">
        <h2>Lista de tarefas</h2>
        <ListaTarefas
          tarefas={tarefasVisibles}
          onCompletar={completarTarefa}
          onEliminar={eliminarTarefa}
        />
        {mensaje}
      </div>
      <ResumenTarefas total={total} pendentes={pendentes} completadas={completadas} />
    </div>
  )
}
