console.log("Upgraded Spotify Web Player JS");

// GLOBALS
let currentSong = new Audio();
let currentIndex = 0;   // track currently playing song


   // SONGS + CARDS DATA (ONE SOURCE)

const songsData = [
    {
        title: "Moonlight",
        artist: "Harnoor",
        cover: "https://i.scdn.co/image/ab67616d00001e029cd3c5b30459fd627feccb03",
        file: "Flutter - The Grey Room _ Clark Sims.mp3"
    },
    {
        title: "Hustler",
        artist: "Clark Sims",
        cover: "https://i.scdn.co/image/ab67616d00001e02e4a28afb4bbde8111d01dd53",
        file: "Claim To Fame - The Grey Room _ Clark Sims.mp3"
    },
    {
        title: "52 Bars",
        artist: "The Grey Room",
        cover: "https://i.scdn.co/image/ab67616d00001e0252664d0a0a571f7232193c7b",
        file: "Purple Desire - The Grey Room _ Clark Sims.mp3"
    },
    {
        title: "Flop",
        artist: "Alge",
        cover: "https://i.scdn.co/image/ab67616d00001e029cd3c5b30459fd627feccb03",
        file: "test demo_drums - Alge.mp3"
    }
];


   //DOM SELECTORS

const playlistUL = document.querySelector(".playlist-box ul");
const cardsContainer = document.querySelector(".cards");

const playPauseBtn = document.querySelector(".play-btn");
const prevBtn = document.querySelector(".player-controls img:nth-child(2)");
const nextBtn = document.querySelector(".player-controls img:nth-child(4)");

const seekBar = document.querySelector(".seekbar");
const cards = document.querySelector(".cards");
const leftBtn = document.querySelector(".left-btn");
const rightBtn = document.querySelector(".right-btn");


   // BUILD PLAYLIST DYNAMICALLY

songsData.forEach((song, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
        <img class="invert" src="assets/images/music.svg" alt="song-pic">
        <div class="info">
            <div>${song.title}</div>
            <div>${song.artist}</div>
        </div>
        <div class="play_now">
            <span>Play Now</span>
            <img src="assets/images/Play-Now.svg" class="invert">
        </div>
    `;

    li.addEventListener("click", () => {
        currentIndex = index;
        playSong(currentIndex);
    });

    playlistUL.appendChild(li);
});


   // BUILD CARDS DYNAMICALLY

songsData.forEach((song, index) => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
        <div class="play">
            <img src="assets/images/play.svg" class="imgP" data-index="${index}">
        </div>

        <img src="${song.cover}" alt="Album image">
        <h3>${song.title}</h3>
        <p>${song.artist}</p>
    `;

    cardsContainer.appendChild(card);
});


   // HIGHLIGHT ACTIVE SONG IN PLAYLIST

function highlightActiveSong() {
    Array.from(playlistUL.children).forEach((li, idx) => {
        li.classList.toggle("active", idx === currentIndex);
    });
}


   // HIGHLIGHT ACTIVE CARD

function highlightActiveCard() {
    document.querySelectorAll(".card").forEach((card, idx) => {
        card.classList.toggle("active-card", idx === currentIndex);
    });
}


   // PLAY A SONG BY INDEX

function playSong(index) {
    currentSong.src = "/songs/" + songsData[index].file;
    currentSong.play();

    playPauseBtn.src = "assets/images/pause1.svg";

    highlightActiveSong();
    highlightActiveCard();
}


   // PLAY BUTTON IN CARDS

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("imgP")) {
        currentIndex = parseInt(e.target.getAttribute("data-index"));
        playSong(currentIndex);
    }
});


  // PLAY / PAUSE BUTTON

playPauseBtn.addEventListener("click", () => {
    if (currentSong.paused) {
        currentSong.play();
        playPauseBtn.src = "assets/images/pause1.svg";
    } else {
        currentSong.pause();
        playPauseBtn.src = "assets/images/Play-Now1.svg";
    }
});


   // PREV BUTTON

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + songsData.length) % songsData.length;
    playSong(currentIndex);
});


  // NEXT BUTTON

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % songsData.length;
    playSong(currentIndex);
});


  // SEEK BAR PROGRESS

currentSong.addEventListener("timeupdate", () => {
    const progress = (currentSong.currentTime / currentSong.duration) * 100 || 0;
    seekBar.style.width = progress + "%";
});


  // SEEK BAR CLICK

document.querySelector(".player-bar").addEventListener("click", (e) => {
    const barWidth = e.currentTarget.offsetWidth;
    const clickX = e.offsetX;
    currentSong.currentTime = (clickX / barWidth) * currentSong.duration;
});


  // Scroll - Arrows
const scrollAmount = 250; // how much to scroll each click

rightBtn.addEventListener("click", () => {
  cards.scrollBy({
    left: scrollAmount,
    behavior: "smooth"
  });
});

leftBtn.addEventListener("click", () => {
  cards.scrollBy({
    left: -scrollAmount,
    behavior: "smooth"
  });
});


//hamburger
document.querySelector(".hamburger").addEventListener("click", () => {
  document.querySelector(".left").style.left="0"
})

//close
document.querySelector(".close-icon").addEventListener("click", () => {
  document.querySelector(".left").style.left="-100%"
})

//volume range
document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
  currentSong.volume=parseInt(e.target.value)/100
  
})

