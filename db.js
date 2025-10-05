class VideoProgressDB {
    constructor() {
        this.dbName = 'VideoProgressDB';
        this.storeName = 'videoProgress';
        this.dbVersion = 1;
        this.db = null;
    }

    async openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.dbVersion);
            request.onsuccess = () => {
                this.db = request.result;
                resolve();
            };
            request.onerror = () => reject(request.error);
            request.onupgradeneeded = (event) => {
                this.db = event.target.result;
                this.db.createObjectStore(this.storeName, { keyPath: 'videoId' });
            };
        });
    }

    async saveProgress(videoId, progress) {
        if (!this.db) await this.openDB();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(this.storeName, 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.put({ videoId, progress });
            request.onsuccess = () => resolve();
            request.onerror = () => reject(request.error);
        });
    }

    async getProgress(videoId) {
        if (!this.db) await this.openDB();
        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction(this.storeName, 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.get(videoId);
            request.onsuccess = () => resolve(request.result ? request.result.progress : null);
            request.onerror = () => reject(request.error);
        });
    }
}

export default VideoProgressDB;