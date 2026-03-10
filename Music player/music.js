const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlistElement = document.getElementById("playlist");

let currentSong = 0;

/* Song List */

const songs = [

{
title:"Song One",
artist:"Artist A",
src:"songs/song1.mp3"
},

{
title:"Song Two",
artist:"Artist B",
src:"songs/song2.mp3"
},

{
title:"Song Three",
artist:"Artist C",
src:"songs/song3.mp3"
}

];

/* Load Song */

function loadSong(index){

const song = songs[index];

title.textContent = song.title;
artist.textContent = song.artist;

audio.src = song.src;

}

loadSong(currentSong);

/* Play Pause */

function playPause(){

if(audio.paused){
audio.play();
}
else{
audio.pause();
}

}

/* Next Song */

function nextSong(){

currentSong++;

if(currentSong >= songs.length){
currentSong = 0;
}

loadSong(currentSong);
audio.play();

}

/* Previous Song */

function prevSong(){

currentSong--;

if(currentSong < 0){
currentSong = songs.length - 1;
}

loadSong(currentSong);
audio.play();

}

/* Progress Bar */

audio.addEventListener("timeupdate", ()=>{

progress.value = (audio.currentTime / audio.duration) * 100;

});

/* Seek */

progress.addEventListener("input", ()=>{

audio.currentTime = (progress.value / 100) * audio.duration;

});

/* Volume Control */

volume.addEventListener("input", ()=>{

audio.volume = volume.value;

});

/* Autoplay Next Song */

audio.addEventListener("ended", nextSong);

/* Playlist */

songs.forEach((song, index)=>{

const li = document.createElement("li");

li.textContent = song.title + " - " + song.artist;

li.onclick = () => {

currentSong = index;

loadSong(currentSong);

audio.play();

};

playlistElement.appendChild(li);

});