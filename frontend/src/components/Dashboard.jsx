import { useState, useEffect } from 'react'

function Dashboard({ token, onLogout }) {
  const [perfil, setPerfil] = useState(null)
  const [error, setError] = useState('')
  const [copiado, setCopiado] = useState(false)

  useEffect(() => {
    console.log('=== JWT GENERADO ===')
    console.log(token)
  }, [token])

  useEffect(() => {
    const obtenerPerfil = async () => {
      try {
        const res = await fetch('/api/perfil', {
          headers: { Authorization: `Bearer ${token}` }
        })
        const data = await res.json()
        if (!res.ok) throw new Error(data.error)
        setPerfil(data.usuario)
      } catch (err) {
        setError(err.message || 'Error al obtener perfil')
      }
    }
    obtenerPerfil()
  }, [token])

  const copiarToken = () => {
    navigator.clipboard.writeText(token)
    setCopiado(true)
    setTimeout(() => setCopiado(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow-md border-b-4 border-ferre-500">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-ferre-500 to-ferre-700 rounded-xl flex items-center justify-center shadow-md shadow-ferre-500/30">
              <i className="fas fa-screwdriver-wrench text-white text-lg"></i>
            </div>
            <div>
              <h2 className="font-bold text-gray-800 text-lg leading-tight">FerreMas</h2>
              <p className="text-xs text-gray-500 leading-tight">Panel de Control</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 hover:text-red-700 border-2 border-red-200 hover:border-red-300 font-semibold py-2 px-4 rounded-xl transition-all duration-200"
          >
            <i className="fas fa-right-from-bracket"></i>
            <span className="hidden sm:inline">Cerrar Sesión</span>
          </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border-2 border-red-200 rounded-xl flex items-center gap-3">
            <i className="fas fa-circle-exclamation text-red-500 text-lg"></i>
            <p className="text-red-600 text-sm font-medium">{error}</p>
          </div>
        )}

        {perfil && (
          <>
            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 mb-6">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-ferre-400 to-ferre-600 rounded-2xl flex items-center justify-center shadow-lg shadow-ferre-500/20">
                  <i className="fas fa-user-helmet-safety text-3xl text-white"></i>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">{perfil.nombre}</h3>
                  <p className="text-gray-500 text-sm flex items-center gap-1">
                    <i className="fas fa-envelope text-ferre-500"></i>
                    {perfil.email}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-ferre-50 rounded-xl p-4 border border-ferre-100">
                  <p className="text-xs font-semibold text-ferre-600 uppercase tracking-wide mb-1">
                    <i className="fas fa-tag mr-1"></i>ID
                  </p>
                  <p className="text-lg font-bold text-gray-800">{perfil.id}</p>
                </div>
                <div className="bg-ferre-50 rounded-xl p-4 border border-ferre-100">
                  <p className="text-xs font-semibold text-ferre-600 uppercase tracking-wide mb-1">
                    <i className="fas fa-user mr-1"></i>Usuario
                  </p>
                  <p className="text-lg font-bold text-gray-800">{perfil.username}</p>
                </div>
                <div className="bg-ferre-50 rounded-xl p-4 border border-ferre-100">
                  <p className="text-xs font-semibold text-ferre-600 uppercase tracking-wide mb-1">
                    <i className="fas fa-envelope mr-1"></i>Email
                  </p>
                  <p className="text-lg font-bold text-gray-800 truncate">{perfil.email}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                  <i className="fas fa-shield-halved text-ferre-500"></i>
                  JSON Web Token
                </h4>
                <button
                  onClick={copiarToken}
                  className="flex items-center gap-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-600 border border-gray-300 rounded-lg py-2 px-3 transition-all duration-200"
                >
                  {copiado ? (
                    <>
                      <i className="fas fa-check text-ferre-500"></i>
                      Copiado
                    </>
                  ) : (
                    <>
                      <i className="fas fa-copy"></i>
                      Copiar
                    </>
                  )}
                </button>
              </div>
              <div className="bg-gray-50 rounded-xl p-4 overflow-x-auto border border-gray-200">
                <pre className="text-ferre-700 text-xs sm:text-sm font-mono whitespace-pre-wrap break-all leading-relaxed">
                  {token}
                </pre>
              </div>
              <p className="text-xs text-gray-400 mt-3 flex items-center gap-1">
                <i className="fas fa-clock"></i>
                Token válido por 2 horas desde su generación
              </p>
            </div>
          </>
        )}
      </main>
    </div>
  )
}

export default Dashboard
