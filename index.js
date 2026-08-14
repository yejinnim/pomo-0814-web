// 뽀모도로 타이머 설정값 (초 단위)
const STORAGE_KEY = "pomodoroMinutes";
const DEFAULT_MINUTES = 25;

// 설정 페이지에서 저장한 시간이 있으면 그 값을 사용 (없으면 기본값 25분)
const savedMinutes = Number(localStorage.getItem(STORAGE_KEY));
const CURRENT_MINUTES =
  Number.isFinite(savedMinutes) && savedMinutes > 0 ? savedMinutes : DEFAULT_MINUTES;
const TOTAL_SECONDS = CURRENT_MINUTES * 60;

let remainingSeconds = TOTAL_SECONDS;
let timerId = null;

const timeDisplay = document.getElementById("time-display");
const currentTimeDisplay = document.getElementById("current-time");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const resetBtn = document.getElementById("reset-btn");

// 현재 시각을 오전/오후 hh:mm:ss 형식으로 화면에 표시
function renderCurrentTime() {
  const now = new Date();
  currentTimeDisplay.textContent = now.toLocaleTimeString("ko-KR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

renderCurrentTime();
setInterval(renderCurrentTime, 1000);

// 남은 시간을 mm:ss 형식 문자열로 변환
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// 화면에 남은 시간 표시
function renderTime() {
  timeDisplay.textContent = formatTime(remainingSeconds);
}

// 타이머 시작
function startTimer() {
  if (timerId !== null) return; // 이미 실행 중이면 무시

  timerId = setInterval(() => {
    if (remainingSeconds <= 0) {
      stopTimer();
      return;
    }
    remainingSeconds -= 1;
    renderTime();
  }, 1000);
}

// 타이머 정지
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// 타이머 초기화
function resetTimer() {
  stopTimer();
  remainingSeconds = TOTAL_SECONDS;
  renderTime();
}

// onClick 방식으로 이벤트 핸들러 연결
startBtn.onclick = startTimer;
stopBtn.onclick = stopTimer;
resetBtn.onclick = resetTimer;

renderTime();
