import React, { useState } from "react";
import booksData from "./data/books.json";
import { Container, Form, Button, ListGroup, Badge } from "react-bootstrap";

export default function App() {
  const [books, setBooks] = useState(booksData);
  const [newBook, setNewBook] = useState({ title: "", author: "", favorite: false });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setNewBook({ ...newBook, [name]: type === "checkbox" ? checked : value });
  };

  const handleAddBook = () => {
    if (!newBook.title.trim() || !newBook.author.trim()) {
      setMessage("Please enter valid Title and Author!");
      return;
    }

    const updatedBooks = [...books, newBook];
    setBooks(updatedBooks);
    saveToJson(updatedBooks);
    setMessage("File saved successfully!");
    setNewBook({ title: "", author: "", favorite: false });
  };

  const saveToJson = (data) => {
    console.log("Simulated save:", JSON.stringify(data, null, 2));
  };

  return (
    <Container className="p-4">
      <h3>A list of Books</h3>
      <ListGroup className="mb-3">
        {books.map((b, i) => (
          <ListGroup.Item key={i}>
            {b.favorite && "★ "} {b.title}
            <Badge bg="secondary" className="float-end">{b.author}</Badge>
          </ListGroup.Item>
        ))}
      </ListGroup>

      <h4>Add a new Book</h4>
      <Form>
        <Form.Group className="mb-2">
          <Form.Label>Title</Form.Label>
          <Form.Control name="title" value={newBook.title} onChange={handleChange} />
        </Form.Group>
        <Form.Group className="mb-2">
          <Form.Label>Author</Form.Label>
          <Form.Control name="author" value={newBook.author} onChange={handleChange} />
        </Form.Group>
        <Form.Group className="mb-3">
          <Form.Check type="checkbox" name="favorite" label="Favorite" checked={newBook.favorite} onChange={handleChange} />
        </Form.Group>
        <Button variant="success" onClick={handleAddBook}>+ Add</Button>
      </Form>

      {message && <p className="mt-3 text-info">{message}</p>}
    </Container>
  );
}