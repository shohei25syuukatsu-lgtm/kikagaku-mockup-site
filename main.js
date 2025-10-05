// Sample video data
const videos = [
    { id: 1, title: 'Video 1', category: 'Category 1', thumbnail: 'https://via.placeholder.com/400x225' },
    { id: 2, title: 'Video 2', category: 'Category 2', thumbnail: 'https://via.placeholder.com/400x225' },
    { id: 3, title: 'Video 3', category: 'Category 1', thumbnail: 'https://via.placeholder.com/400x225' },
];

function renderVideoList(videos) {
    const videoListElement = document.getElementById('video-list');
    videoListElement.innerHTML = '';

    videos.forEach(video => {
        const videoItem = document.createElement('div');
        videoItem.classList.add('video-item');

        videoItem.innerHTML = `
            <a href="video-playback.html?id=${video.id}">
                <img src="${video.thumbnail}" alt="${video.title}">
                <h2>${video.title}</h2>
                <p>Category: ${video.category}</p>
            </a>
        `;

        videoListElement.appendChild(videoItem);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    renderVideoList(videos);
});