console.log("welcome to soundwave");

// initialize the variables
let songIndex = 0;
let audioElement = new Audio('1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myprogressbar = document.getElementById('myprogressbar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
gif.style.opacity = 0;

let songs = [
    { songName: "techno", filePath: "1.mp3", coverPath: "bgspotify1.jpg" },
    { songName: "mahi", filePath: "2.mp3", coverPath: "bgspotify2.jpg" },
    { songName: "dhurandhar", filePath: "3.mp3", coverPath: "bgspotify3.jpg" },
    { songName: "idl", filePath: "4.mp3", coverPath: "bgspotify4.jpg" },
    { songName: "pk", filePath: "5.mp3", coverPath: "bgspotify5.jpg" },
];

// 1. Define the variable FIRST, outside the loop
// 2. Make sure 'songItem' matches the capitalization in your HTML
let songItems = Array.from(document.getElementsByClassName('songItem'));

songItems.forEach((element, i) => { 
    // This loop updates your HTML list with the data from your 'songs' array
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// handle play/pause click
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
        gif.style.opacity = 0;
    }
});

// listen to audio time update
audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myprogressbar.value = progress;
});

// change song position using seekbar
myprogressbar.addEventListener('change', () => {
    audioElement.currentTime = (myprogressbar.value * audioElement.duration) / 100;
});


const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause');
        element.classList.add('fa-play');
    })

}


Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click' , (e)=>{
       makeAllPlays();
       songIndex = parseInt(e.target.id);
       e.target.classList.remove('fa-play');
       e.target.classList.add('fa-pause');
       audioElement.src = 'songs/${songIndex+1}.mp3'; 
       masterSongName.innerText = songs[songIndex].songName;
       audioElement.currentTime = 0;
       audioElement.play();
       masterPlay.classList.remove('fa-play');
       masterPlay.classList.add('fa-pause');
    })
})

document.getElementById('next').addEventListener('click' , ()=>{
    if(songIndex >= songs.length-1){
        songIndex=0
    }
    else{
        songIndex += 1;
    }
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName; 
       audioElement.currentTime = 0;
       audioElement.play();
       masterPlay.classList.remove('fa-play');
       masterPlay.classList.add('fa-pause');
})

document.getElementById('previous').addEventListener('click' , ()=>{
    if(songIndex<=0){
        songIndex=0
    }
    else{
        songIndex -= 1;
    }
    audioElement.src = songs[songIndex].filePath; 
    masterSongName.innerText = songs[songIndex].songName;
       audioElement.currentTime = 0;
       audioElement.play();
       masterPlay.classList.remove('fa-play');
       masterPlay.classList.add('fa-pause');
})