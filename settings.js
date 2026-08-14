// localStorage에 저장할 때 사용할 키
const STORAGE_KEY = "pomodoroMinutes";
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;

const minutesInput = document.getElementById("timer-minutes");
const saveBtn = document.getElementById("save-btn");

// 입력값이 저장 가능한 범위인지 확인
function isValidMinutes(value) {
  if (value === "" || value === null) return false;
  const minutes = Number(value);
  if (Number.isNaN(minutes)) return false;
  return minutes >= MIN_MINUTES && minutes <= MAX_MINUTES;
}

// 저장 버튼 활성/비활성 상태를 입력값에 맞게 갱신
function updateSaveBtnState() {
  saveBtn.disabled = !isValidMinutes(minutesInput.value);
}

// 저장된 설정값이 있으면 입력창에 반영
function loadSavedMinutes() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved !== null) {
    minutesInput.value = saved;
  }
}

// 설정 완료(저장) 처리
function saveMinutes() {
  if (!isValidMinutes(minutesInput.value)) return;

  const minutes = Number(minutesInput.value);
  localStorage.setItem(STORAGE_KEY, String(minutes));

  // 메인 페이지로 돌아가면 새로 저장된 시간이 즉시 반영됨
  window.location.href = "index.html";
}

minutesInput.oninput = updateSaveBtnState;
saveBtn.onclick = saveMinutes;

loadSavedMinutes();
updateSaveBtnState();
