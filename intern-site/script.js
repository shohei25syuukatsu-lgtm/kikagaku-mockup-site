document.addEventListener('DOMContentLoaded', () => {
    // ------------------------------------
    // 1. コース進捗バーの表示とシミュレーション
    // ------------------------------------
    const courses = document.querySelectorAll('.course-card');
    
    // サーバーから取得される進捗データのモック
    const progressData = {
        'はじめに': 100, // 完了
        'データサイエンスの基礎': 50, // 50%完了
        '機械学習の基礎': 0, // 未着手
        'ディープラーニングの基礎': 0,
    };

    courses.forEach(card => {
        const titleElement = card.querySelector('h4');
        if (!titleElement) return;

        const courseTitle = titleElement.textContent.trim();
        const progress = progressData[courseTitle] || 0;

        // 進捗バーの要素を作成
        const progressBarContainer = document.createElement('div');
        progressBarContainer.className = 'progress-container';
        
        const progressBar = document.createElement('div');
        progressBar.className = 'progress-bar';
        progressBar.style.width = `${progress}%`;
        
        // 進捗率のテキスト表示
        const progressText = document.createElement('span');
        progressText.className = 'progress-text';
        
        // 構造に追加
        progressBarContainer.appendChild(progressBar);
        card.appendChild(progressBarContainer);
        card.appendChild(progressText);

        // 完了したコースに特別なクラスを付与
        if (progress === 100) {
            card.classList.add('completed');
            progressText.textContent = '✅ 完了済み';
        } else if (progress > 0) {
            progressText.textContent = `${progress}% 完了`;
        } else {
             progressText.textContent = '未着手';
        }
    });
});