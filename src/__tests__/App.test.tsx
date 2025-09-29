import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'

describe('App', () => {
  test('renders app title', () => {
    render(<App />)
    expect(screen.getByText('Social Support App')).toBeInTheDocument()
  })

  test('renders language buttons', () => {
    render(<App />)
    expect(screen.getByText('English')).toBeInTheDocument()
    expect(screen.getByText('Español')).toBeInTheDocument()
    expect(screen.getByText('العربية')).toBeInTheDocument()
  })

  test('changes language when button is clicked', () => {
    render(<App />)
    
    const spanishButton = screen.getByText('Español')
    fireEvent.click(spanishButton)
    
    expect(screen.getByText('Aplicación de Apoyo Social')).toBeInTheDocument()
  })

  test('renders login and signup buttons', () => {
    render(<App />)
    expect(screen.getByText('Login')).toBeInTheDocument()
    expect(screen.getByText('Sign Up')).toBeInTheDocument()
  })
})