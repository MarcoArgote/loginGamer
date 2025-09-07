import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Lock, Eye, EyeOff, Gamepad2 } from 'lucide-react'

const LoginForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // Simular login
    setTimeout(() => {
      setIsLoading(false)
      alert('¡Bienvenido a Pensala, genio!')
    }, 2000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <motion.form
      className="auth-form"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, x: 300 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -300 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <motion.div className="form-header">
        <Gamepad2 size={40} className="form-icon" />
        <h2>¡Bienvenido de vuelta!</h2>
        <p>Continuá desafiando tu mente</p>
      </motion.div>

      <div className="form-fields">
        <motion.div 
          className="field-group"
          whileHover={{ scale: 1.02 }}
          whileFocus={{ scale: 1.02 }}
        >
          <User className="field-icon" size={20} />
          <input
            type="text"
            name="username"
            placeholder="Nombre de usuario"
            value={formData.username}
            onChange={handleChange}
            required
            className="form-input"
          />
        </motion.div>

        <motion.div 
          className="field-group"
          whileHover={{ scale: 1.02 }}
          whileFocus={{ scale: 1.02 }}
        >
          <Lock className="field-icon" size={20} />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Contraseña"
            value={formData.password}
            onChange={handleChange}
            required
            className="form-input"
          />
          <button
            type="button"
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        </motion.div>
      </div>

      <motion.button
        type="submit"
        className="submit-btn"
        disabled={isLoading}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {isLoading ? (
          <motion.div
            className="loading-spinner"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        ) : (
          'Iniciar Sesión'
        )}
      </motion.button>

      <div className="form-footer">
        <a href="#" className="forgot-password">¿Olvidaste tu contraseña?</a>
      </div>
    </motion.form>
  )
}

export default LoginForm
