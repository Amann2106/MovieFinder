import { useState } from "react";
import "./MovieSearch.css"

function MovieSearch() {
    const [query, setQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const searchMovies = async () => {
        if(query.trim() === "") {
            setError("please enter a movie name.");
            console.log("search clicked");
            return;
   
        }

        setLoading(true);
        setError("");

        try{
            const res = await fetch(
                `https://api.themoviedb.org/3/search/movie?api_key=9b33d97d7721053d1195c4cb6d55b266&query=${query}`
            );
            const data = await res.json();
            if(data.results && data.results.length > 0) {
                setMovies(data.results);
            } else {
                setError("No movies found");
                setMovies([]);
            }
            console.log("API called", query);
        } catch {
            setError("Something went wrong. Try again...");
        }
        setLoading(false);
    };


    return (

        <div className="app-container">
            <h1>Search your desired movie</h1>
            <div className="search-box">
                <input
                type="text"
                placeholder="Search for a movie..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                    if(e.key === "Enter") {
                        searchMovies();
                    }
                }}
                />
                <button id="btn" onClick={searchMovies}>Search</button>
            </div>
            {loading && <p className="message">Loading...</p>}
            {error && <p className="message">{error}</p>}

            <div className="movie-grid">
                {movies.map(movie => (
                    <div className="movie-card" key={movie.id}>
                        <img
                         src={movie.poster_path
                            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                            : "https://via.placeholder.com/300x450?text=No+Image"
                         } 
                        alt={movie.title}
                        />
                        <h3>{movie.title}</h3>
                        <p>{movie.release_date?.slice(0, 4)}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MovieSearch;