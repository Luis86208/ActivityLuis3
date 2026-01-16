import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const API_URL = "http://localhost:5000/books";

  const [query, setQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [bookshelf, setBookshelf] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    description: "",
  });
  const [selectedBook, setSelectedBook] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  
  const fetchBookshelf = async () => {
    try {
      const res = await axios.get(API_URL);
      setBookshelf(res.data);
    } catch (err) {
      console.log("Error fetching books:", err);
    }
  };

  useEffect(() => {
    fetchBookshelf();
  }, []);

  
  const handleSearch = async () => {
    if (!query.trim()) return;

    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
          query
        )}`
      );
      const data = await res.json();
      setSearchResults(data.items || []);
    } catch (err) {
      console.log("Search error:", err);
    }
  };

 
  const addBook = async () => {
    if (!newBook.title || !newBook.author)
      return alert("Please fill in title & author");

    try {
      await axios.post(API_URL, newBook);
      setNewBook({ title: "", author: "", description: "" });
      fetchBookshelf();
    } catch (err) {
      console.log("Add book error:", err);
    }
  };

 
  const deleteBook = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchBookshelf();
    } catch (err) {
      console.log("Delete error:", err);
    }
  };

 
  const openModal = (book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedBook(null);
    setIsModalOpen(false);
  };

  return (
    <div className="container">
      <header className="header">
        <div className="logo">
          <img
            src="opened-book-3163 (1).png"
            alt="Icon"
            className="book-icon"
          />
          <h1>Bookshelf</h1>
        </div>

        <div className="search-bar-top">
          <input
            type="text"
            placeholder="Search books..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button onClick={handleSearch}>🔍</button>
        </div>
      </header>

      <div className="content">
        {/* BOOKSHELF SECTION */}
        <div className="bookshelf-section">
          <h2>My Bookshelf</h2>

          <div className="add-book">
            <input
              type="text"
              placeholder="Book Title"
              value={newBook.title}
              onChange={(e) =>
                setNewBook({ ...newBook, title: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Author"
              value={newBook.author}
              onChange={(e) =>
                setNewBook({ ...newBook, author: e.target.value })
              }
            />
            <input
              type="text"
              placeholder="Description"
              value={newBook.description}
              onChange={(e) =>
                setNewBook({ ...newBook, description: e.target.value })
              }
            />
            <button onClick={addBook} className="add-btn">
              Add
            </button>
          </div>

          {bookshelf.length === 0 ? (
            <p className="empty">No books yet. Add one!</p>
          ) : (
            <ul className="bookshelf-list">
              {bookshelf.map((b) => (
                <li key={b.id}>
                  <span>
                    <strong>{b.title}</strong> by {b.author}
                  </span>
                  <div className="book-actions">
                    <button className="view-btn" onClick={() => openModal(b)}>
                      View
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => deleteBook(b.id)}
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

   
        <div className="search-section">
          <p>Search Results</p>
          <div className="search-results">
            {searchResults.length > 0 ? (
              searchResults.map((book) => (
                <div key={book.id} className="search-item">
                  <strong>{book.volumeInfo.title}</strong> <br />
                  <span>
                    by{" "}
                    {book.volumeInfo.authors
                      ? book.volumeInfo.authors.join(", ")
                      : "Unknown"}
                  </span>
                </div>
              ))
            ) : (
              <p>No search results yet.</p>
            )}
          </div>
        </div>
      </div>

      {isModalOpen && selectedBook && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <h3>Book Details</h3>
            <p>
              <strong>Title:</strong> {selectedBook.title}
            </p>
            <p>
              <strong>Author:</strong> {selectedBook.author}
            </p>
            <p>
              <strong>Description:</strong>{" "}
              {selectedBook.description || "No description"}
            </p>
            <button className="close-btn" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
