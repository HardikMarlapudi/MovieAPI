import React, {useState, useEffect} from 'react';
import '../styles/Home.css';

function Home(props) {

    const [movieList, setMovieList] = useState([]);

    const generateMovie = () => {
        fetch('https://api.themoviedb.org/3/discover/movie?api_key=fad3e0de5ffc2a7f5f5718175f665ef0')
            .then(res => res.json())
            .then(json => setMovieList(json.results));
        }

    useEffect(() => {
        generateMovie();
    },[]);

    console.log(movieList);

    return (
        <>
            <h2 id="title">MovieMania</h2>
            <div id="home">
                <p id="info">
                    Welcome to MovieMania! You are one way to select the movies of your choice.
                </p>
            </div>

           <div>
            {movieList.map((movie) => (
               <img id="movieCard" src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}/>
            ))}
           </div>
        </>
    )
}

export default Home;
