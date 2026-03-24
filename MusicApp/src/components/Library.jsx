import React from 'react'

function Library({ favSongs, setFavSongs }) {

  const songs = [
    "Zingaat",
  "Apsara Aali",
  "Mala Ved Lagale Premache",
  "Tik Tik Vajate Dokyat",
  "Sairat Zaala Ji",
  "Yad Lagla",
  "Kombadi Palali",
  "Dolby Walya",
  "Hi Poli Saajuk Tupatali",
  "Kesariya",
  "Tum Hi Ho",
  "Chaleya",
  "Raataan Lambiyan",
  "Apna Bana Le",
  "Tere Pyaar Mein",
  "Ghungroo",
  "Dil Diyan Gallan",
  "Bekhayali",
  "Kaise Hua"
  ]

  const addToFav = (song) => {
    if (!favSongs.includes(song)) {
      setFavSongs([...favSongs, song])
    }
  }

  return (
    <div>
      <h2>Library</h2>

      {songs.map((song, index) => (
        <div key={index}>
          {song}
          <button onClick={() => addToFav(song)} style={{ backgroundColor: "white", border: "none" }}>❤️</button>
        </div>
      ))}
    </div>
  )
}

export default Library