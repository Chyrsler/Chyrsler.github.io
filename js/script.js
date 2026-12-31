// Music button: starts the song, turns the spotlight up and makes the dancer dance.
const audio = document.getElementById('bgMusic');
const stage = document.getElementById('stage');
const button = document.getElementById('musicButton');

audio.volume = 0.3;
button.hidden = false;

button.addEventListener('click', () => {
    if (audio.paused) {
        audio.play().catch(() => {
            button.textContent = "Music couldn't load";
        });
    } else {
        audio.pause();
    }
});

// Follow the audio itself, so the stage is also right when the music is
// paused from headphones or the browser's own media controls.
function update() {
    const playing = !audio.paused;
    stage.classList.toggle('playing', playing);
    button.textContent = playing ? 'Pause music' : 'Play music';
}

audio.addEventListener('play', update);
audio.addEventListener('pause', update);
