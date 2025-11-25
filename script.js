console.log("Welcome to Spotify");

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName: "Mere Rashke Qamar", filePath: "songs/1.mp3", coverPath: "covers/1.jpg"},
    {songName: "Jee Karda", filePath: "songs/2.mp3", coverPath: "covers/2.jpg"},
    {songName: "Sawan Aaya Hai", filePath: "songs/3.mp3", coverPath: "covers/3.jpg"},
    {songName: "Laung Laachi Title Song ", filePath: "songs/4.mp3", coverPath: "covers/4.jpg"},
    {songName: "Naam - E - Wafa", filePath: "songs/5.mp3", coverPath: "covers/5.jpg"},
    {songName: "Saanson ko jine ka sahara", filePath: "songs/2.mp3", coverPath: "covers/6.jpg"},
    {songName: "Haan Sikha Maine Jeena Jeena Mere Humdum", filePath: "songs/2.mp3", coverPath: "covers/7.jpg"},
    {songName: "Hum Naa Rahein Hum", filePath: "songs/2.mp3", coverPath: "covers/8.jpg"},
    {songName: "Exclusive", filePath: "songs/2.mp3", coverPath: "covers/9.jpg"},
    {songName: "Tu Zaroori", filePath: "songs/4.mp3", coverPath: "covers/10.jpg"},
]

songItems.forEach((element, i)=>{ 
    element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
})
 

// Handle play/pause click
masterPlay.addEventListener('click', ()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
})
// Listen to Events
audioElement.addEventListener('timeupdate', ()=>{ 
    // Update Seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)* 100); 
    myProgressBar.value = progress;
})

myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
})

const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    })
}

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{ 
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = `songs/${songIndex+1}.mp3`;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    })
})

document.getElementById('next').addEventListener('click', ()=>{
    if(songIndex>=9){
        songIndex = 0
    }
    else{
        songIndex += 1;
    }
    audioElement.src = `songs/${songIndex+1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');

})

document.getElementById('previous').addEventListener('click', ()=>{
    if(songIndex<=0){
        songIndex = 0
    }
    else{
        songIndex -= 1;
    }
    audioElement.src = `songs/${songIndex+1}.mp3`;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
})
// Load actual song durations
songItems.forEach((element, i) => { 
    let audio = new Audio(songs[i].filePath);

    audio.addEventListener("loadedmetadata", () => {
        let total = audio.duration;
        let minutes = Math.floor(total / 60);
        let seconds = Math.floor(total % 60);
        if(seconds < 10) seconds = "0" + seconds;

        element.querySelector(".time").innerText = `${minutes}:${seconds}`;
    });
});
let remainingTime = document.getElementById("remainingTime");

audioElement.addEventListener('timeupdate', () => {
    if (!isNaN(audioElement.duration)) {
        let total = audioElement.duration;
        let current = audioElement.currentTime;
        let remaining = Math.floor(total - current);

        let min = Math.floor(remaining / 60);
        let sec = Math.floor(remaining % 60);

        if (sec < 10) sec = "0" + sec;

        remainingTime.innerText = `${min}:${sec}`;
    }
});
