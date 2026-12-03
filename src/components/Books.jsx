import { Component } from "react";

import fantasy from "../data/fantasy.json"
import { Card, Row, Col, Button, ButtonGroup } from "react-bootstrap";

const ORDINAMENTI = [
    { id: 'titolo', etichetta: 'Titolo' },
    { id: 'prezzo-asc', etichetta: 'Prezzo ↑' },
    { id: 'prezzo-desc', etichetta: 'Prezzo ↓' },
]

const confronti = {
    titolo: (a, b) => a.title.localeCompare(b.title),
    'prezzo-asc': (a, b) => a.price - b.price,
    'prezzo-desc': (a, b) => b.price - a.price,
}

const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' })

class Books extends Component {
    state = {
        ordine: "titolo"
    }
    render() {
        const libri = fantasy.toSorted(confronti[this.state.ordine])
        return (
            <>
                <ButtonGroup className="mb-3" aria-label="Ordina i libri">
                    {ORDINAMENTI.map((o) => (
                        <Button
                            key={o.id}
                            variant={o.id === this.state.ordine ? 'dark' : 'outline-dark'}
                            onClick={() => this.setState({ ordine: o.id })}
                        >
                            {o.etichetta}
                        </Button>
                    ))}
                </ButtonGroup>

                <Row className="g-3">
                    {
                        libri.map((book) => (
                            <Col sm={12} md={6} lg={4} xl={3} key={book.asin}>
                                <Card className="h-100">
                                    <Card.Img variant="top" src={book.img} alt={book.title} className="h-75" />
                                    <Card.Body>
                                        <Card.Title>{book.title}</Card.Title>
                                        <Card.Text>
                                            {euro.format(book.price)}
                                        </Card.Text>
                                    </Card.Body>
                                </Card>
                            </Col>
                        ))
                    }
                </Row>
            </>
        )
    }
}

export default Books;