import ContactForm from './components/ContactForm'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Entre em Contato</h1>
        <p>Preencha o formulário abaixo e entraremos em contato em breve</p>
      </header>
      <main>
        <ContactForm />
      </main>
      <footer className="app-footer">
        <p> {new Date().getFullYear()} Todos os direitos reservados</p>
      </footer>
    </div>
  )
}

export default App
