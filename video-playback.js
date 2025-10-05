// Get video ID from URL parameter
const urlParams = new URLSearchParams(window.location.search);
const videoId = urlParams.get('id');

// Sample video data
const videos = [
    { id: 1, title: 'Video 1', category: 'Category 1', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
    { id: 2, title: 'Video 2', category: 'Category 2', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
    { id: 3, title: 'Video 3', category: 'Category 1', src: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4' },
];

function playVideo(videoId) {
    const video = videos.find(v => v.id === parseInt(videoId));
    if (video) {
        const videoPlayer = document.getElementById('video-player');
        videoPlayer.src = video.src;
        videoPlayer.play();
    } else {
        console.error('Video not found');
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    if (videoId) {
        await playVideo(videoId);
    } else {
        console.error('No video ID provided');
    }
});