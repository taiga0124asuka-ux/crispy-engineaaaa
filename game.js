document.addEventListener('DOMContentLoaded', () => {
    const GRID_SIZE = 9; // マス目の総数 (3x3)
    const GAME_DURATION = 15; // ゲーム時間 (秒)
    const MIN_DELAY = 400; // モグラの最小出現間隔 (ms)
    const MAX_DELAY = 1000; // モグラの最大出現間隔 (ms)

    const gameGrid = document.getElementById('game-grid');
    const scoreDisplay = document.getElementById('score');
    const startButton = document.getElementById('start-button');
    const messageDisplay = document.getElementById('message');

    let score = 0;
    let timeRemaining = GAME_DURATION;
    let gameTimerId = null;
    let moleTimerId = null;
    let lastMoleIndex = -1; // 最後にモグラが出現したインデックス

    // 1. マス目（穴）を生成
    for (let i = 0; i < GRID_SIZE; i++) {
        const hole = document.createElement('div');
        hole.classList.add('hole');
        hole.setAttribute('data-index', i);
        // クリックイベントを追加
        hole.addEventListener('click', handleMoleClick);
        gameGrid.appendChild(hole);
    }
    const holes = document.querySelectorAll('.hole');

    // 2. モグラを叩いたときの処理
    function handleMoleClick(event) {
        const hole = event.target;
        // 'mole'クラス（モグラが出現している状態）があるか確認
        if (hole.classList.contains('mole')) {
            score++;
            scoreDisplay.textContent = score;
            
            // モグラを隠す (連続クリック防止と見た目のため)
            hole.classList.remove('mole');
            
            // 次のモグラ出現タイマーをリセットし、すぐに出現させる
            clearTimeout(moleTimerId);
            showMole(); 
        }
    }

    // 3. モグラをランダムな場所に出現させる
    function showMole() {
        // 現在出現しているモグラを全て隠す
        holes.forEach(h => h.classList.remove('mole'));

        let randomIndex;
        // 最後にモグラが出た場所以外をランダムに選ぶ
        do {
            randomIndex = Math.floor(Math.random() * GRID_SIZE);
        } while (randomIndex === lastMoleIndex);
        
        lastMoleIndex = randomIndex;
        
        const nextHole = holes[randomIndex];
        nextHole.classList.add('mole');

        // 次のモグラを出現させるまでのランダムな待ち時間を設定
        const randomDelay = Math.random() * (MAX_DELAY - MIN_DELAY) + MIN_DELAY;
        
        // ゲームが終了していない場合のみ、次の出現タイマーを設定
        if (timeRemaining > 0) {
            moleTimerId = setTimeout(() => {
                // モグラを隠してから再度出現処理を呼び出す
                nextHole.classList.remove('mole');
                showMole(); 
            }, randomDelay);
        }
    }

    // 4. ゲームをスタートさせる
    function startGame() {
        score = 0;
        timeRemaining = GAME_DURATION;
        scoreDisplay.textContent = score;
        messageDisplay.textContent = `残り時間: ${timeRemaining}秒`;
        startButton.disabled = true;
        
        // 既存のタイマーをクリア
        clearTimeout(moleTimerId);
        clearInterval(gameTimerId);

        // ゲーム時間管理タイマー
        gameTimerId = setInterval(() => {
            timeRemaining--;
            messageDisplay.textContent = `残り時間: ${timeRemaining}秒`;

            if (timeRemaining <= 0) {
                endGame();
            }
        }, 1000); // 1秒ごとに実行

        // モグラ出現開始
        showMole(); 
    }

    // 5. ゲームを終了させる
    function endGame() {
        clearInterval(gameTimerId);
        clearTimeout(moleTimerId);
        startButton.disabled = false;
        
        // 全てのモグラを隠す
        holes.forEach(h => h.classList.remove('mole'));

        messageDisplay.textContent = `ゲーム終了！最終スコアは ${score}点です！`;
    }

    startButton.addEventListener('click', startGame);
    
    // 初期メッセージ
    messageDisplay.textContent = `ゲーム時間 ${GAME_DURATION}秒！「ゲームスタート」を押してください。`;
});