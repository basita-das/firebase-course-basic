import "./App.css";
import { Auth } from "./components/auth";

import { useEffect, useState } from "react";
import { db, auth } from "./config/firebase";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
} from "firebase/firestore";

function App() {
  const [movieList, setMovieList] = useState([]);
  const movieCollectionRef = collection(db, "movies");

  // ADD MOVIE
  const [newMovieName, setNewMovieName] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [isOscar, setIsOscar] = useState(false);

  // UPDATE MOVIE
  const [updatedTitle, setUpdatedTitle] = useState("");

  const getMovieList = async () => {
    const data = await getDocs(movieCollectionRef);
    const filteredData = data.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    }));
    setMovieList(filteredData);
  };

  const handleSubmissionMovie = async () => {
    await addDoc(movieCollectionRef, {
      title: newMovieName,
      releaseDate: releaseDate,
      oscar: isOscar,
      userId: auth?.currentUser?.uid,
    });
    getMovieList();
  };

  const deleteMovie = async (id) => {
    const movieDoc = doc(db, "movies", id);
    await deleteDoc(movieDoc);
    getMovieList();
  };

  const updateMovieTitle = async (id) => {
    const movieDoc = doc(db, "movies", id);
    await updateDoc(movieDoc, { title: updatedTitle });
    getMovieList();
  };

  useEffect(() => {
    getMovieList();
  }, []);

  return (
    <div className="App">
      <Auth />

      <h1>Movie List</h1>

      <input
        placeholder="movie title..."
        onChange={(e) => setNewMovieName(e.target.value)}
      />
      <input
        type="number"
        placeholder="release year..."
        onChange={(e) => setReleaseDate(Number(e.target.value))}
      />
      <label>
        <input type="checkbox" onChange={(e) => setIsOscar(e.target.checked)} />
        Received an Oscar
      </label>
      <button onClick={handleSubmissionMovie}>Add Movie</button>

      {movieList.map((movie) => (
        <div key={movie.id}>
          <h1>Name</h1>
          <h2 style={{ color: movie.oscar ? "green" : "red" }}>
            {movie.title}
          </h2>
          <p>{movie.releaseDate}</p>

          <button onClick={() => deleteMovie(movie.id)}>Delete</button>
          <div>
            <h1>Update Movie Title</h1>
            <input
              placeholder="New movie title"
              onChange={(e) => setUpdatedTitle(e.target.value)}
            />
            <button onClick={() => updateMovieTitle(movie.id)}>Update</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
