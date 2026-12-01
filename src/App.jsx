import { Container, Row, Col } from 'react-bootstrap'
import './App.css'
import Header from './components/fixedComponents/Header'
import Footer from './components/fixedComponents/Footer'
import Welcome from './components/fixedComponents/Welcome'

function App() {
  

  return (
    <>
      <Header/>
      <Welcome/>
      <Footer/>
    </>
  )
}

export default App
