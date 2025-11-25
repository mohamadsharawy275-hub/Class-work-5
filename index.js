// Array to store all songs
let songs = [];

// Load songs from local storage when page loads
loadFromStorage();
renderSongs();

/* 
 * Adds a new song to the list
 */
function addSong() {
    const title = document.getElementById("songTitle").value.trim();
    const url = document.getElementById("songURL").value.trim();

    if (title === "" || url === "") {
        alert("Please fill all fields");
        return;
    }

    const song = {
        title: title,
        url: url,
        time: Date.now()
    };

    songs.push(song);
    saveToStorage();
    renderSongs();

    // Clear inputs
    document.getElementById("songTitle").value = "";
    document.getElementById("songURL").value = "";
}

/*
 * Displays songs in the HTML table
 */
function renderSongs() {
    const sortType = document.getElementById("sortType").value;

    let sorted = [...songs];

    if (sortType === "new") {
        sorted.sort((a, b) => b.time - a.time);
    } else {
        sorted.sort((a, b) => a.time - b.time);
    }

    const table = document.getElementById("songsTable");
    table.innerHTML = "";

    sorted.forEach(song => {
        const row = `
            <tr>
                <td>${song.title}</td>
                <td><a href="${song.url}" target="_blank">Open</a></td>
                <td>
                    <button class="btn btn-danger btn-sm" onclick="deleteSong(${song.time})">Delete</button>
                </td>
            </tr>`;
        table.innerHTML += row;
    });
}

/*
 * Removes a song by its timestamp ID
 */
function deleteSong(timeID) {
    songs = songs.filter(song => song.time !== timeID);
    saveToStorage();
    renderSongs();
}

/*
 * Saves songs to localStorage
 */
function saveToStorage() {
    localStorage.setItem("SongsList", JSON.stringify(songs));
}

/*
 * Loads songs from localStorage
 */
function loadFromStorage() {
    const txt = localStorage.getItem("SongsList");
    if (txt) {
        songs = JSON.parse(txt);
    }
}
