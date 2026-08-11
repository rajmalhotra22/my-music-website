const songs = [
    {
        name: "Song 1",
        artist: "Raj's Playlist",
        file: "song.mp3"
    },
    {
        name: "Song 2",
        artist: "Raj's Playlist",
        file: "song2.mp3"
    },
    {
        name: "Song 3",
        artist: "Raj's Playlist",
        file: "song3.mp3"
    },
    {
        name: "Song 4",
        artist: "Raj's Playlist",
        file: "song4.mp3"
    },
    {
        name: "Song 5",
        artist: "Raj's Playlist",
        file: "song5.mp3"
    },
    {
        name: "Song 6",
        artist: "Raj's Playlist",
        file: "song6.mp3"
    }
];


let currentSong = 0;

let isPlaying = false;


const audio = new Audio();


const playButton = document.querySelector(".play");

const nextButton = document.querySelector(".next");

const prevButton = document.querySelector(".prev");

const songTitle = document.querySelector(".song-title");

const artist = document.querySelector(".artist");

const progress = document.querySelector("#progress");

const currentTime = document.querySelector("#current-time");

const duration = document.querySelector("#duration");

const volume = document.querySelector("#volume");

const playlistContainer =
    document.querySelector("#playlist-container");



/* LOAD SONG */

function loadSong() {

    const song = songs[currentSong];

    audio.src = song.file;

    songTitle.textContent = song.name;

    artist.textContent = song.artist;

    updatePlaylist();

}


/* PLAY */

function playSong() {

    audio.play();

    isPlaying = true;

    playButton.textContent = "⏸";

}


/* PAUSE */

function pauseSong() {

    audio.pause();

    isPlaying = false;

    playButton.textContent = "▶";

}


/* PLAY BUTTON */

playButton.addEventListener("click", () => {

    if (isPlaying) {

        pauseSong();

    } else {

        playSong();

    }

});


/* NEXT */

nextButton.addEventListener("click", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong();

    playSong();

});


/* PREVIOUS */

prevButton.addEventListener("click", () => {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    loadSong();

    playSong();

});


/* AUTO NEXT */

audio.addEventListener("ended", () => {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    loadSong();

    playSong();

});


/* PROGRESS */

audio.addEventListener("timeupdate", () => {

    if (!audio.duration) return;

    const percentage =
        (audio.currentTime / audio.duration) * 100;

    progress.value = percentage;

    currentTime.textContent =
        formatTime(audio.currentTime);

});


/* DURATION */

audio.addEventListener("loadedmetadata", () => {

    duration.textContent =
        formatTime(audio.duration);

});


/* CHANGE SONG POSITION */

progress.addEventListener("input", () => {

    if (!audio.duration) return;

    audio.currentTime =
        (progress.value / 100) * audio.duration;

});


/* VOLUME */

volume.addEventListener("input", () => {

    audio.volume = volume.value;

});


/* FORMAT TIME */

function formatTime(time) {

    const minutes =
        Math.floor(time / 60);

    const seconds =
        Math.floor(time % 60);

    return `${minutes}:${seconds
        .toString()
        .padStart(2, "0")}`;

}


/* PLAYLIST */

function createPlaylist() {

    playlistContainer.innerHTML = "";

    songs.forEach((song, index) => {

        const item =
            document.createElement("div");

        item.classList.add("song-item");

        item.innerHTML = `
            <span class="song-number">
                ${index + 1}
            </span>

            <span class="song-info">
                ${song.name}
                <br>
                <small>${song.artist}</small>
            </span>

            <span>▶</span>
        `;


        item.addEventListener("click", () => {

            currentSong = index;

            loadSong();

            playSong();

        });


        playlistContainer.appendChild(item);

    });

}


/* UPDATE ACTIVE SONG */

function updatePlaylist() {

    const items =
        document.querySelectorAll(".song-item");

    items.forEach((item, index) => {

        item.classList.toggle(
            "active",
            index === currentSong
        );

    });

}


/* START */

createPlaylist();

loadSong();