function App() {
  const tracks = [
    {
      id: 1,
      title: "Musicfun soundtrack",
      url: "https://musicfun.it-incubator.app/api/samurai-way-soundtrack.mp3",
    },
    {
      id: 2,
      isSelected: true,
      title: "Musicfun soundtrack instrumental",
      url: "https://musicfun.it-incubator.app/api/samurai-way-soundtrack-instrumental.mp3",
    },
  ];

  if (tracks === null) {
    return (
      <div>
        <h1>Musicfun player</h1>
        <span>Loading...</span>
      </div>
    );
  }

  if (tracks.length === 0) {
    return (
      <div>
        <h1>Musicfun player</h1>
        <span>No tracks</span>
      </div>
    );
  }

  return (
    <div>
      <h1>Musicfun player</h1>
      <ul>
        {tracks.map(track => {
          return (
            <li
              key={track.id}
              style={{
                border: track.isSelected ? "1px solid orange" : "none",
              }}
            >
              <div>{track.title}</div>
              <audio src={track.url} controls></audio>{" "}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
