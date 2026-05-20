import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router'
import Nav from '../components/Nav.jsx'
import TareasForm from '../components/TareasForm.jsx'
import ConfirmModal from "../components/ConfirmModal.jsx"

const Tareas = () => {
  const [tarea, setTarea] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5
  const navigate = useNavigate()
  const token = localStorage.getItem('fakestore_token') || sessionStorage.getItem('fakestore_token')

  const filteredTarea = tarea.filter((tarea) => {
    const query = searchTerm.trim().toLowerCase()
    if (!query) return true
    return [tarea.userId, tarea.title, tarea.body]
      .join(' ')
      .toLowerCase()
      .includes(query)
  })

  const totalPages = Math.max(1, Math.ceil(filteredTarea.length / itemsPerPage))
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentTarea = filteredTarea.slice(startIndex, startIndex + itemsPerPage)

  useEffect(() => {
    if (!token) {
      navigate('/')
      return
    }

    const fetchTarea = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com')
        if (!response.ok) {
          throw new Error('Error al cargar los tarea')
        }

        const data = await response.json()
        setProducts(data.map((tarea) => ({ ...tarea, source: 'api' })))
      } catch (err) {
        setError(err.message || 'No se pudieron cargar los tarea')
      } finally {
        setLoading(false)
      }
    }

    fetchTarea()
  }, [navigate, token])

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1)
  }

  const handleEditProduct = async (tarea) => {
    setTareaError('')
    setLoadingTareaDetail(true)

    const localTarea = tarea.find((tarea) => tarea.id === tareaId)
    if (localTarea) {
      setEditingTarea(localTarea)
      setShowTareaForm(true)
      setLoadingTareaDetail(false)
      return
    }

    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/${tareaId}`)
      if (!response.ok) {
        throw new Error('Error al cargar el tarea')
      }

      const data = await response.json()
      setEditingTarea({ ...data, source: 'api' })
      setShowTareaForm(true)
    } catch (err) {
      setTareaError(err.message || 'No se pudo cargar el tarea')
    } finally {
      setLoadingTareaDetail(false)
    }
  }

  const handleUpdateTarea = async (formData) => {
    setTareaError('')
    setTareaSuccess('')
    setTareaSubmitting(true)

    const isLocalTarea = editingTarea?.source !== 'api'

    try {
      if (isLocalTarea) {
        setTarea((prev) =>
          prev.map((p) =>
            p.id === editingTarea.id ? { ...p, ...formData, source: p.source || 'local' } : p
          )
        )
        setTareaSuccess('tarea actualizado correctamente.')
        setShowTareaForm(false)
        setEditingTarea(null)
        return
      }

      const response = await fetch(`https://jsonplaceholder.typicode.com/${editingTarea.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Error actualizando tarea')
      }

      const data = await response.json()
      setTarea((prev) =>
        prev.map((p) => (p.id === editingTarea.id ? { ...data, source: 'api' } : p))
      )
      setTareaSuccess('tarea actualizado correctamente.')
      setShowTareaForm(false)
      setEditingTarea(null)
      console.log('fakestore updated tarea:', data)
    } catch (err) {
      setTareaError(err.message || 'No se pudo actualizar el tarea')
    } finally {
      setTareaSubmitting(false)
    }
  }

  const handleDeleteTarea = async (tareaId) => {
    setTareaToDelete(tareaId)
    setShowDeleteConfirm(true)
  }

  const confirmDeleteTarea = async () => {
    if (!tareaToDelete) return

    setTareaError('')
    setTareaSuccess('')
    setShowDeleteConfirm(false)

    try {
      const tarea = tarea.find((p) => p.id === tareaToDelete)
      if (tarea?.source !== 'api') {
        setTarea((prev) => prev.filter((p) => p.id !== tareaToDelete))
        setTareaSuccess('tarea eliminado correctamente.')
        setTareaToDelete(null)
        return
      }

      const response = await fetch(`https://jsonplaceholder.typicode.com/${tareaToDelete}`, {
        method: 'DELETE'
      })

      if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Error eliminando tarea')
      }

      setTarea((prev) => prev.filter((p) => p.id !== tareaToDelete))
      setTareaSuccess('Producto eliminado correctamente.')
      setTareaToDelete(null)
    } catch (err) {
      setTareaError(err.message || 'No se pudo eliminar el tarea')
      setTareaToDelete(null)
    }
  }

  const cancelDeleteTarea = () => {
    setShowDeleteConfirm(false)
    setTareaToDelete(null)
  }

  const [showTareasForm, setShowTareaForm] = useState(false)
  const [tareaSubmitting, setTareaSubmitting] = useState(false)
  const [tareaError, setTareaError] = useState('')
  const [tareaSuccess, setTareaSuccess] = useState('')
  const [editingTarea, setEditingTarea] = useState(null)
  const [loadingTareaDetail, setLoadingTareaDetail] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [tareaToDelete, setTareaToDelete] = useState(null)

  const handleCreatetarea = async (formData) => {
    settareaError('')
    settareaSuccess('')
    settareaSubmitting(true)

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (!response.ok) {
        const text = await response.text()
        throw new Error(text || 'Error creando tarea')
      }

      const data = await response.json()
      const newTarea = { ...data, source: 'local' }
      setTarea((prev) => [newTarea, ...(prev || [])])
      setTareaSuccess('Tarea creado correctamente. ID: ' + (newTarea.id || '—'))
      setShowTareaForm(false)
      setEditingTarea(null)
      setCurrentPage(1)
    } catch (err) {
      setTareaError(err.message || 'No se pudo crear el tarea')
    } finally {
      setTareaSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {token && <Nav />}

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6 space-y-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">Tareas</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">Total Tareas</p>
                <p className="mt-1 text-xl font-semibold text-slate-900">{filteredTareas.length}</p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => {
                    setEditingTarea(null)
                    setShowTareaForm((s) => !s)
                  }}
                  className="rounded-2xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-500"
                >
                  Nuevo Tarea
                </button>
              </div>
            </div>
          </div>

          <div className="max-w-xl">
            <label htmlFor="product-search" className="sr-only">Buscar Tarea</label>
            <input
              id="product-search"
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Buscar por título, descripción o categoría"
              className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 outline-none shadow-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
          </div>
        </div>
        {tareaError && <div className="mb-4 rounded-2xl bg-rose-50 px-4 py-3 text-rose-700">{tareaError}</div>}
        {tareaSuccess && <div className="mb-4 rounded-2xl bg-emerald-50 px-4 py-3 text-emerald-700">{tareaSuccess}</div>}

        {showTareasForm && (
          <TareaForm
            initialData={editingTarea || {}}
            onSubmit={editingTarea ? handleUpdateTarea : handleCreatetarea}
            submitting={tareaSubmitting || loadingTareaDetail}
            onClose={() => {
              setShowTareaForm(false)
              setEditingTarea(null)
            }}
          />
        )}

        <ConfirmModal
          title="Confirmar eliminación"
          message="¿Estás seguro de que deseas eliminar este Tarea? Esta acción no se puede deshacer."
          isOpen={showDeleteConfirm}
          isDangerous={true}
          onConfirm={confirmDeleteTarea}
          onCancel={cancelDeleteTarea}
        />

        <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-200">
          <div className="border-b border-slate-200 px-6 py-4 bg-slate-100">
            <h2 className="text-lg font-medium text-slate-900">Catálogo</h2>
          </div>

          <div className="p-4">
            {loading ? (
              <div className="flex items-center justify-center py-20 text-slate-500">Cargando Tarea...</div>
            ) : error ? (
              <div className="rounded-2xl bg-rose-50 px-4 py-6 text-rose-700">{error}</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">userId</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Title</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Body</th>
                      <th className="px-6 py-3 text-sm font-semibold uppercase tracking-wide text-slate-500">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 bg-white">
                    {currentTarea.map((tarea) => (
                      <tr key={tarea.id} className="hover:bg-slate-50">
                        <td className="px-6 py-4 align-top text-sm text-slate-700 max-w-xl wrap-break-word">{tarea.userId}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-700 max-w-xl wrap-break-word">{tarea.title}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-600 max-w-2xl wrap-break-word">{tarea.body}</td>
                        <td className="px-6 py-4 align-top text-sm text-slate-700">
                        </td>
                        <td className="px-6 py-4 align-top text-sm text-slate-700">
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditTarea(tarea.id)}
                              disabled={loadingTareaDetail}
                              className="rounded-full w-full bg-blue-600 px-3 py-1 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                            >
                              Editar tarea
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteTarea(tarea.id)}
                              className="rounded-full w-full bg-red-600 px-3 py-1 text-white transition hover:bg-red-700"
                            >
                              Eliminar tarea
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                <div className="mt-6 flex flex-col gap-3 rounded-3xl bg-slate-50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-slate-600">
                    Página {currentPage} de {totalPages}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                    >
                      Anterior
                    </button>

                    {[...Array(totalPages)].map((_, index) => {
                      const page = index + 1
                      return (
                        <button
                          key={page}
                          type="button"
                          onClick={() => handlePageChange(page)}
                          className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
                            currentPage === page
                              ? 'bg-indigo-600 text-white shadow-sm'
                              : 'bg-white text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {page}
                        </button>
                      )
                    })}

                    <button
                      type="button"
                      onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

export default Products
