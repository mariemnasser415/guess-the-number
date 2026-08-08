 (function(){
      let low, high, maxAttempts;
      let secret, tries;
      let highScore = localStorage.getItem("highScore") ? parseInt(localStorage.getItem("highScore")) : null;

      const difficulty = document.getElementById('difficulty');
      const guessInput = document.getElementById('guessInput');
      const submitBtn = document.getElementById('submitBtn');
      const resetBtn = document.getElementById('resetBtn');
      const message = document.getElementById('message');
      const attempts = document.getElementById('attempts');
      const rangeText = document.getElementById('rangeText');
      const highScoreEl = document.getElementById('highScore');
      const winSound = document.getElementById('winSound');
      const loseSound = document.getElementById('loseSound');

      function setDifficulty(level){
        if(level === "easy"){ low=1; high=50; maxAttempts=12; }
        else if(level === "medium"){ low=1; high=100; maxAttempts=10; }
        else { low=1; high=200; maxAttempts=8; }
      }

      function newGame(){
  setDifficulty(difficulty.value);
        secret = Math.floor(Math.random() * (high - low + 1)) + low;
        tries = 0;
        message.textContent = '';
        attempts.textContent = `المحاولات: ${tries} / ${maxAttempts}`;
        guessInput.value = '';
        guessInput.disabled = false;
        submitBtn.disabled = false;
        rangeText.textContent =` خمّني رقم بين ${low} و ${high} — عندك ${maxAttempts} محاولات`;
        updateHighScore();
      }

      function checkGuess(){
        const val = Number(guessInput.value);
        if (!Number.isInteger(val)) {
          message.textContent = '⚠ رجاءً دخلي رقم صحيح.';
          return;
        }
        tries++;
        if (val === secret) {
          message.textContent = `🎉 مبروك! الرقم الصحيح هو ${secret}`;
          if (!highScore || tries < highScore) {
            highScore = tries;
            localStorage.setItem("highScore", highScore);
            updateHighScore();
          }
          winSound.play();
            endGame();
        } else if (tries >= maxAttempts) {
          message.textContent = `❌ انتهت المحاولات! الرقم كان ${secret}`;
          loseSound.play();
          endGame();
        } else if (val < secret) {
          message.textContent = '🔼 أكبر من كده';
        } else {
          message.textContent = '🔽 أصغر من كده';
        }
        attempts.textContent = `المحاولات: ${tries} / ${maxAttempts}`;
        guessInput.value = '';
        guessInput.focus();
      }

      function endGame(){
        guessInput.disabled = true;
        submitBtn.disabled = true;
      }

      function updateHighScore(){
        highScoreEl.textContent = highScore ? highScore + " محاولة" : "—";
      }

      submitBtn.addEventListener('click', checkGuess);
      guessInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') checkGuess(); });
      resetBtn.addEventListener('click', newGame);
      difficulty.addEventListener('change', newGame);

      newGame();
    })();
