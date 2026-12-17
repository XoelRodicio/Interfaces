import { useState } from "react"
import './bootstrap.min.css';
import "bootstrap-icons/font/bootstrap-icons.css";

function Header() {
  return (
    <nav className="navbar" style={{ backgroundColor: "#1f3a5f"  }}>
      <div className="container-fluid justify-content-center">
        <span className="navbar-brand" style={{ color: "#ffffff"}}>AS MIÑAS TAREFAS</span>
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
    <div className="bg-white text-center mb-3">
      <h2 className="h5 fw-bold text-dark">Novas tarefas</h2>
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Escribe aquí unha nova tarefa..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
      </div>
      <button
        className="btn"
        style={{ backgroundColor: "#1f3a5f", color: "#ffffff" }}
        onClick={handleClick}
      >
        Engadir tarefa
      </button>
    </div>
  )
}

function FiltroTarefas({ filtro, onCambiarFiltro }) {
  return (
    <div className="text-center">
      <h2 className="h5">Filtrar</h2>
      <div className="d-inline-flex align-items-start gap-2">
        <label className="form-check d-flex align-items-center gap-2">
          <input
            type="radio"
            className="form-check"
            checked={filtro === "todas"}
            onChange={() => onCambiarFiltro("todas")}
          />
          Todas
        </label>
        <label className="form-check d-flex align-items-center gap-2">
          <input
            type="radio"
            className="form-check"
            checked={filtro === "pendentes"}
            onChange={() => onCambiarFiltro("pendentes")}
          />
          Pendentes
        </label>
        <label className="form-check d-flex align-items-center gap-2">
          <input
            type="radio"
            className="form-check"
            checked={filtro === "completadas"}
            onChange={() => onCambiarFiltro("completadas")}
          />
          Completadas
        </label>
      </div>
    </div>
  )
}

function ElementoTarefa({ tarefa, onCompletar, onEliminar, onEditar, id, editarTexto }) {

  return (
    <div className="d-flex justify-content-between align-items-center py-3 border-bottom gap-2">
      <label className="form-check d-flex align-items-center gap-2 text-start text-dark mb-0">
        <input type="checkbox" className="form-check" checked={tarefa.completada} onChange={() => onCompletar(tarefa.id)}/>
        <span>
          {id == tarefa.id ? <input type="text" className="form-control" value={tarefa.quantify} autoFocus onChange={(e) => {editarTexto(tarefa.id, e.target.value)}} onBlur={() => onEditar(tarefa.id)}/> : (`${tarefa.nome} [${tarefa.quantify}]`)}
        </span>
      </label>
      <div className="d-inline-flex gap-2">
        <button className="btn" onClick={() => onEditar(tarefa.id)}>
          <i className="bi bi-pencil"></i>
        </button>
        <button className="btn" style={{ backgroundColor: "#fd7979"}} onClick={() => onEliminar(tarefa.id)}>
          <i className="bi bi-trash"></i>
        </button>
      </div>
    </div>
  )
}


function ListaTarefas({ tarefas, onCompletar, onEliminar, onEditar, id, editarTexto }) {
  return (
    <div>
      {tarefas.map((tarefa) => (
        <ElementoTarefa
          key={tarefa.id}
          tarefa={tarefa}
          onCompletar={onCompletar}
          onEditar={onEditar}
          onEliminar={onEliminar}
          id={id}
          editarTexto={editarTexto}
        />
      ))}
    </div>
  )
}

function ResumenTarefas({ total, pendentes, completadas }) {
  return (
    <div className="text-center">
      Resumo: Total: {total} | Pendentes: {pendentes} | Completadas: {completadas}
    </div>
  )
}

function Footer() {
  return (
    <nav className="navbar justify-content-center">
      <div className="d-inline-flex align-items-center gap-12">
        <label className="d-flex align-items-center">
          <i className="bi bi-arrow-left"></i>
        </label>
        <label className="d-flex align-items-center">
          <i className="bi bi-house"></i>
        </label>
        <label className="d-flex align-items-center">
          <i className="bi bi-person"></i>
        </label>
      </div>
    </nav>
  )
}

export default function AppCarrito() {
  const [tarefas, setTarefas] = useState([
    { id: 1, nome: "Jabón", prezo: 29.99, quantify: 20},
    { id: 2, nome: "Kipá", prezo: 40.00, quantify: 30},
    { id: 3, nome: "Didi Burguer", prezo: 12.99, quantify: 40},
  ])

  const [id, setId] = useState(-1)

  const [filtro, setFiltro] = useState("todas")

  function engadirTarefa(nome, prezo, quantify) {
    const novasTarefas = tarefas.slice()
    novasTarefas.push({ 
      id: tarefas.length + 1, 
      nome: nome,
      prezo: prezo,
      quantify: quantify })
    setTarefas(novasTarefas)
  }

  const completarTarefa = (id) => {
    setTarefas(
      tarefas.map((tarea) => {
        return tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea;
      })
    )
  }

  function editarTarefa(id1) {
    if (id != id1) {
      setId(id1)
    } else {
      setId(-1)
    }
  }

  function editarTexto(id, novaQuantify) {
    setTarefas(
      tarefas.map((tarea) => 
        tarea.id === id ? { ...tarea, quantify: novaQuantify } : tarea
      )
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
    mensaje = <div className="text-center py-3">Non hai tarefas {filtro === "todas" ? "" : filtro}</div>
  }

  return (
    <div className="container-fluid p-0 border bg-white text-dark my-3" style={{ maxWidth: "400px"}}>
      <Header />
      <div className="p-3 border-bottom">
        <Formulario onAnhadir={engadirTarefa} />
        <div className="border my-3"></div>
        <FiltroTarefas filtro={filtro} onCambiarFiltro={setFiltro} />
      </div>
      <div className="px-3 pt-3">
        <h2 className="h6 text-center fw-bold text-dark pb-2 border-bottom mb-0">Lista de la compra</h2>
        <ListaTarefas
          tarefas={tarefasVisibles}
          onCompletar={completarTarefa}
          onEditar={editarTarefa}
          onEliminar={eliminarTarefa}
          id={id}
          editarTexto={editarTexto}
        />
        {mensaje}
      </div>
      <div className="my-3"></div>
      <ResumenTarefas total={total} pendentes={pendentes} completadas={completadas} />
      <div className="border my-3"></div>
      <Footer />
    </div>
  )
}
