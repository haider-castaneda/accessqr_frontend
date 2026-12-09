import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar'
import { enviar } from '../../services/api'

function Registro() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    nombre: '',
    tipo_documento: '',
    documento: '',
    telefono: '',
    tipo_usuario: '',
    contrasena: '',
    confirmar_contrasena: '',
    autoriza_datos: false,
  })
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (formData.contrasena !== formData.confirmar_contrasena) {
      setError('Las contraseñas no coinciden')
      return
    }
    if (!formData.autoriza_datos) {
      setError('Debes autorizar el tratamiento de tus datos personales')
      return
    }
    setCargando(true)
    try {
      const data = await enviar('/registro', formData)
      navigate('/confirmacion', {
        state: { usuario: formData, respuesta: data },
      })
    } catch (err) {
      setError(err.message || 'Error al registrar la solicitud')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="aq-pagina">
      <Navbar />

      <main className="aq-contenido aq-contenido--medio">
        <div className="aq-encabezado-pagina">
          <h1>Crear mi cuenta</h1>
          <p>Completa tus datos y la administración revisará tu solicitud.</p>
        </div>

        {error && (
          <div className="aq-aviso aq-aviso--error">
            <span className="aq-aviso__punto" />
            <span>{error}</span>
          </div>
        )}

        <section className="aq-tarjeta">
          <form
            className="aq-tarjeta__cuerpo aq-tarjeta__cuerpo--amplio"
            onSubmit={handleSubmit}
          >
            <div className="aq-campo-grupo">
              <label className="aq-etiqueta">Nombre completo</label>
              <input
                type="text"
                className="aq-campo"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="aq-rejilla aq-rejilla--2" style={{ gap: '0 16px' }}>
              <div className="aq-campo-grupo">
                <label className="aq-etiqueta">Tipo de documento</label>
                <select
                  className="aq-campo"
                  name="tipo_documento"
                  value={formData.tipo_documento}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="CC">Cédula de ciudadanía</option>
                  <option value="TI">Tarjeta de identidad</option>
                  <option value="CE">Cédula de extranjería</option>
                </select>
              </div>

              <div className="aq-campo-grupo">
                <label className="aq-etiqueta">Número de documento</label>
                <input
                  type="text"
                  className="aq-campo"
                  name="documento"
                  value={formData.documento}
                  onChange={handleChange}
                  required
                />
                <p className="aq-ayuda">Solo números, entre 5 y 20 dígitos.</p>
              </div>

              <div className="aq-campo-grupo">
                <label className="aq-etiqueta">Teléfono</label>
                <input
                  type="text"
                  className="aq-campo"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="aq-campo-grupo">
                <label className="aq-etiqueta">Tipo de vinculación</label>
                <select
                  className="aq-campo"
                  name="tipo_usuario"
                  value={formData.tipo_usuario}
                  onChange={handleChange}
                  required
                >
                  <option value="">Seleccionar...</option>
                  <option value="empleado">Empleado</option>
                  <option value="miembro">Miembro</option>
                  <option value="aprendiz">Aprendiz</option>
                  <option value="instructor">Instructor</option>
                </select>
              </div>

              <div className="aq-campo-grupo">
                <label className="aq-etiqueta">Contraseña</label>
                <input
                  type="password"
                  className="aq-campo"
                  name="contrasena"
                  value={formData.contrasena}
                  onChange={handleChange}
                  required
                />
                <p className="aq-ayuda">Mínimo 8 caracteres.</p>
              </div>

              <div className="aq-campo-grupo">
                <label className="aq-etiqueta">Confirmar contraseña</label>
                <input
                  type="password"
                  className="aq-campo"
                  name="confirmar_contrasena"
                  value={formData.confirmar_contrasena}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            
            <div className="aq-campo-grupo aq-autorizacion">
              <label className="aq-check">
                <input
                  type="checkbox"
                  name="autoriza_datos"
                  checked={formData.autoriza_datos}
                  onChange={handleChange}
                  required
                />
                <span>
                  Autorizo el tratamiento de mis datos personales conforme a la
                  Ley 1581 de 2012.
                </span>
              </label>
 
              <details className="aq-politica">
                <summary>Leer la política de tratamiento de datos</summary>
                <p>
                  El Equipo de Desarrollo de AccessQR, responsable del
                  tratamiento, recolecta tu nombre, tipo y número de documento,
                  teléfono y tipo de vinculación con la única finalidad de
                  controlar y registrar tu ingreso y salida de las instalaciones.
                </p>
                <p>
                  Tus datos no se comparten con terceros ni se usan para ningún
                  otro fin. Se conservan mientras dure tu vinculación con el centro.
                </p>
                <p>
                  Conforme al artículo 15 de la Constitución Política y a la Ley
                  1581 de 2012, puedes conocer, actualizar, rectificar y suprimir
                  tus datos, y revocar esta autorización, solicitándolo a la
                  administración del centro.
                </p>
              </details>
            </div>


            <button
              type="submit"
              className="aq-btn aq-btn--primario aq-btn--bloque"
              disabled={cargando}
            >
              {cargando ? 'Enviando...' : 'Enviar solicitud'}
            </button>
          </form>
        </section>
      </main>
    </div>
  )
}

export default Registro
