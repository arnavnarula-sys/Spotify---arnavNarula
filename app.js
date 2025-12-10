const clientId = "f5084c689c174bc2abbd893d5ff15741";
const clientSecret = "a2451386f17c42ae8343ba77323f4fd2";
const icon = document.querySelector(".icon");
const parentDiv = document.querySelector(".main-songs");
// const query = window.prompt('what song do you want?')
// to be replaced by an input box

icon.addEventListener('click', () => {
    const query = document.querySelector(".input-box").value;
    parentDiv.innerHTML = "";
    getAccessToken(query);
})

async function getAccessToken(query) {
  const authString = `${clientId}:${clientSecret}`;
  const b64 = btoa(authString);

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Authorization": "Basic " + b64,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: "grant_type=client_credentials"
  });

  const data = await res.json();
  const token = data.access_token;
  getSongId(query, token)
}

async function getSongId(songName, token) {
  const url = `https://api.spotify.com/v1/search?q=${encodeURIComponent(songName)}&type=track&limit=10`;

  const res = await fetch(url, {
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  const data = await res.json();
  const id = data.tracks.items[0].id;
  const track = data.tracks.items;
  track.forEach((val, idx) => {
    console.log(track[idx].name);
    console.log(track[idx].id);
    console.log(`https://open.spotify.com/track/${id}`);
    console.log(track[idx].artists[0].name);
    console.log(track[idx].album.images[0].url)
    createElement(
        track[idx].name, track[idx].artists[0].name, track[idx].album.images[0].url, track[idx].id
    )
    });
}

function createElement(track_name, track_artist, track_image, track_id) {
    const songE = document.createElement("div");
    songE.classList.add("song");
    songE.innerHTML = `
        <img class="song-picture" src="${track_image}">
        <div class="song-details">
            <!-- song name and composer here -->
            <a href="https://open.spotify.com/track/${track_id}" target="_blank">${track_name}</a>
            <span>${track_artist}</span>
        </div>
    `;
    parentDiv.append(songE)
}