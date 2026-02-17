// AUDIO PLAYER
const audio = document.getElementById('audio');
const audioToggle = document.getElementById('audio-toggle');
const audioProgress = document.getElementById('audio-progress');

audioToggle.addEventListener('click', () => {

    if(audio.paused){
        audio.play();
        audioToggle.textContent = "Pause";
    }
    else{
        audio.pause();
        audioToggle.textContent = "Play";
    }

});

audio.addEventListener('timeupdate', () => {
    audioProgress.max = audio.duration;
    audioProgress.value = audio.currentTime;
});

audioProgress.addEventListener('input', () => {
    audio.currentTime = audioProgress.value;
});


// VIDEO PLAYER
const video = document.getElementById('video');
const videoToggle = document.getElementById('video-toggle');
const videoProgress = document.getElementById('video-progress');

videoToggle.addEventListener('click', () => {

    if(video.paused){
        video.play();
        videoToggle.textContent = "Pause";
    }
    else{
        video.pause();
        videoToggle.textContent = "Play";
    }

});

video.addEventListener('timeupdate', () => {
    videoProgress.max = video.duration;
    videoProgress.value = video.currentTime;
});

videoProgress.addEventListener('input', () => {
    video.currentTime = videoProgress.value;
});
