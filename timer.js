const timeShowHeader = document.getElementById("time-show");
const startBtn = document.getElementById("timer-btn");
const userColorInput = document.getElementById("usr-color-inp");
const selectParent = document.getElementById("usr-select");
const timerContainer = document.getElementById("timer-container");

userColorInput.addEventListener("input", function () {
  const colorValue = userColorInput.value;

  timerContainer.style.boxShadow = `0 0 20px ${colorValue}`;
  timeShowHeader.style.color = colorValue;
  document.getElementById("color-text").style.color = colorValue;
  startBtn.style.backgroundColor = colorValue;
  selectParent.style.color = colorValue;
});

startBtn.addEventListener("click", function () {
  if (selectParent.value === "Pick Your Time") {
    alert("Please Select a Number");
  } else {
    const usrTimerTime = Number(selectParent.value);

    let trackCount = 0;
    let minuteCount = 0;
    let secondCount = 0;
    const stopTimer = usrTimerTime * 60;
    const minute = timeShowHeader.children[0];
    const seconds = timeShowHeader.children[2];

    const trackInterval = setInterval(() => {
      console.log("running");
      trackCount++;

      secondCount++;

      if (secondCount === 60) {
        secondCount = 1;
        minuteCount++;
        minute.innerText = minuteCount;
      }

      seconds.innerText = secondCount;

      if (stopTimer === trackCount) {
        clearInterval(trackInterval);
        seconds.innerText = "00";

        if (startBtn.innerText === "Again") {
          startBtn.innerText = "Start";
          startBtn.style.display = "inline-block";
        } else {
          startBtn.innerText = "Again";
          startBtn.style.display = "inline-block";
        }
      }
    }, 1000);
    trackCount = 0;
    minuteCount = 0;
    secondCount = 0;
    minute.innerText = 0;
    startBtn.style.display = "none";
  }
});
