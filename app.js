// app.js 

// Array containing all 18 poems
const poems = [
    { title: "Poem 1", content: "Content of poem 1..." },
    { title: "Poem 2", content: "Content of poem 2..." },
    { title: "Poem 3", content: "Content of poem 3..." },
    // ...continue for all 18 poems
];

// Function to search through poems
function searchPoem(query) {
    return poems.filter(poem => poem.title.includes(query) || poem.content.includes(query));
}

// Basic audio player setup
const audioPlayer = document.createElement('audio');

audioPlayer.controls = true;

document.body.appendChild(audioPlayer);

// Function to play audio for a poem
function playAudio(poemAudioSrc) {
    audioPlayer.src = poemAudioSrc;
    audioPlayer.play();
}

// Poet overview
const poetOverview = "Overview about the poet...";

// Themes
const themes = [
    "Theme 1",
    "Theme 2",
    // ...other themes
];

// Explanations
const explanations = {
    "Poem 1": "Explanation for poem 1...",
    "Poem 2": "Explanation for poem 2...",
    // ...explanations for all poems
};

// Summaries
const summaries = {
    "Poem 1": "Summary of poem 1...",
    "Poem 2": "Summary of poem 2...",
    // ...summaries for all poems
};

// Dictionary feature
function defineWord(word) {
    // Dummy function for defining a word
    return `${word}: definition...`;
}