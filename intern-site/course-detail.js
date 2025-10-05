document.addEventListener('DOMContentLoaded', () => {
    const completeButton = document.getElementById('complete-lesson-btn');
    
    // レッスン完了処理のシミュレーション
    function markLessonAsCompleted() {
        // 1. UIの更新
        completeButton.textContent = '完了しました！';
        completeButton.classList.remove('btn-primary');
        completeButton.classList.add('btn-secondary', 'disabled');
        
        // カリキュラムリストの現在のレッスンを完了済みにする
        const currentLesson = document.querySelector('.lesson-item.current');
        if (currentLesson) {
            currentLesson.classList.remove('current');
            currentLesson.classList.add('completed');
            currentLesson.querySelector('.status').textContent = '✅';
        }
        
        // 次のレッスンをハイライトする
        const nextLesson = currentLesson ? currentLesson.nextElementSibling : null;
        if (nextLesson) {
             nextLesson.classList.add('current');
             nextLesson.querySelector('.status').textContent = '▶';
        }
        
        alert('レッスンを完了しました！進捗が更新されます。');
    }

    // ボタンにイベントリスナーを追加
    completeButton.addEventListener('click', (event) => {
        event.preventDefault(); 
        
        if (!completeButton.classList.contains('disabled')) {
            markLessonAsCompleted();
        }
    });
});