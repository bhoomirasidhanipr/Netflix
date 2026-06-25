import React from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "Only On Netflix",
    movies: [
      { title: "Leo", image: "/images/leo.jpeg" },
      { title: "Jailer", image: "/images/jailer.jpeg" },
      { title: "Vikram", image: "/images/vikram.jpeg" },
      { title: "Beast", image: "/images/beast.jpeg" },
      { title: "Master", image: "/images/master.jpeg" },
      { title: "The Grey Man", image: "/images/the-grey-man.jpeg" },
    ],
  },
  {
    title: "Trending Now",
    movies: [
      { title: "Stranger Things", image: "/images/stranger-things.jpeg" },
      { title: "Shadow And Bone", image: "/images/shadow-and-bone.jpeg" },
      { title: "Narcos", image: "/images/narcos.jpeg" },
      { title: "Breaking Bad", image: "/images/breaking-bad.jpeg" },
      { title: "Dune", image: "/images/dune.jpeg" },
      { title: "Extraction", image: "/images/extraction.jpeg" },
    ],
  },
  {
    title: "Popular Movies",
    movies: [
      { title: "Avatar", image: "/images/avatar.jpeg" },
      { title: "Avatar 2", image: "/images/avatar-1.jpeg" },
      { title: "RRR", image: "/images/rrr-1.jpeg" },
      { title: "Wednesday", image: "/images/wednesday-1.jpeg" },
      { title: "Pathaan", image: "/images/pathan.jpeg" },
      { title: "Peaky Blinders", image: "/images/peak-blinders.jpeg" },
    ],
  },
];

function Home() {
  const username = localStorage.getItem("username") || "User";
  const plan = localStorage.getItem("subscriptionPlan") || "Basic";

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <>
      <div className="navbar">
        <div className="logo">N</div>

        <Link to="/home">Home</Link>
        <Link to="/home">Shows</Link>
        <Link to="/home">Movies</Link>
        <Link to="/home">Games</Link>
        <Link to="/subscription">My Plan</Link>

        <div className="nav-actions">
          <span className="plan-pill">{plan} Plan</span>
          <span className="user">Welcome, {username}</span>
          <button className="logout-btn" type="button" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="banner">
        <div className="banner-content">
          <h1>NETFLIX</h1>

          <p>
            Unlimited movies, TV shows and more. Watch anywhere. Cancel anytime.
          </p>

          <button className="btn play">▶ Play</button>
          <button className="btn info">More Info</button>
          <Link to="/subscription" className="btn subscribe-btn">
            Upgrade Plan
          </Link>
        </div>
      </div>

      {sections.map((section) => (
        <div className="section" key={section.title}>
          <h2>{section.title}</h2>

          <div className="movies">
            {section.movies.map((movie) => (
              <img
                key={`${section.title}-${movie.title}`}
                src={movie.image}
                alt={movie.title}
              />
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

export default Home;