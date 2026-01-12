// 게임 상태
let score = 0;
let selectedApples = [];
const GRID_SIZE = 8;
const TOTAL_APPLES = GRID_SIZE * GRID_SIZE;

// DOM 요소
const gameGrid = document.getElementById('gameGrid');
const scoreElement = document.getElementById('score');

// 사과 배열 초기화 (1~9 사이의 랜덤 숫자)
function initApples() {
  const apples = [];
  for (let i = 0; i < TOTAL_APPLES; i++) {
    apples.push(Math.floor(Math.random() * 9) + 1);
  }
  return apples;
}

// 게임 그리드 생성
function createGameGrid() {
  gameGrid.innerHTML = '';
  const apples = initApples();
  
  apples.forEach((number, index) => {
    const appleElement = document.createElement('div');
    appleElement.className = 'apple';
    appleElement.dataset.index = index;
    appleElement.dataset.number = number;
    
    const numberElement = document.createElement('span');
    numberElement.className = 'number';
    numberElement.textContent = number;
    
    appleElement.appendChild(numberElement);
    appleElement.addEventListener('click', () => handleAppleClick(appleElement));
    
    gameGrid.appendChild(appleElement);
  });
}

// 사과 클릭 핸들러
function handleAppleClick(appleElement) {
  // 이미 매칭된 사과는 클릭 불가
  if (appleElement.classList.contains('matched')) {
    return;
  }
  
  // 이미 선택된 사과를 다시 클릭하면 선택 해제
  if (appleElement.classList.contains('selected')) {
    appleElement.classList.remove('selected');
    selectedApples = selectedApples.filter(apple => apple !== appleElement);
    return;
  }
  
  // 최대 2개까지만 선택 가능
  if (selectedApples.length >= 2) {
    // 이미 2개 선택되어 있으면 첫 번째 선택 해제
    const firstSelected = selectedApples[0];
    firstSelected.classList.remove('selected');
    selectedApples.shift();
  }
  
  // 사과 선택
  appleElement.classList.add('selected');
  selectedApples.push(appleElement);
  
  // 2개 선택되면 합산 확인
  if (selectedApples.length === 2) {
    setTimeout(() => {
      checkMatch();
    }, 300);
  }
}

// 매칭 확인
function checkMatch() {
  if (selectedApples.length !== 2) return;
  
  const apple1 = selectedApples[0];
  const apple2 = selectedApples[1];
  const num1 = parseInt(apple1.dataset.number);
  const num2 = parseInt(apple2.dataset.number);
  const sum = num1 + num2;
  
  if (sum === 9) {
    // 합이 9이면 점수 증가 및 매칭 처리
    score += 2;
    scoreElement.textContent = score;
    
    // 매칭된 사과 처리
    apple1.classList.remove('selected');
    apple1.classList.add('matched');
    apple2.classList.remove('selected');
    apple2.classList.add('matched');
    
    // 선택 배열 초기화
    selectedApples = [];
  } else {
    // 합이 9가 아니면 선택 해제
    apple1.classList.remove('selected');
    apple2.classList.remove('selected');
    selectedApples = [];
  }
}

// 게임 시작
createGameGrid();
