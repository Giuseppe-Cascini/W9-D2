import { Container, Row, Col, Card } from 'react-bootstrap'
import './App.css'
import Header from './components/fixedComponents/Header'
import Footer from './components/fixedComponents/Footer'
import Welcome from './components/fixedComponents/Welcome'
import Books from './components/Books'
import fantasy from './data/fantasy.json'

function App() {


  return (
    <>
      <Header />
      <Container as= "main">
        <Welcome />
        <Books  Books={fantasy}/>
      </Container>
      <Footer />
    </>
  )
}

export default App
