// ==========================================
// 📝 Question Data
// ==========================================
const questions = [
    {
        id: 1,
        question: "드디어 고대하던 첫 출근 날! 회사 로비에 도착한 당신의 심정은?",
        choices: [
            {
                value: "A",
                text: '"다들 나를 어떻게 볼까? 빨리 친해지고 싶다!"',
                sub: "(설렘 반, 기대 반)"
            },
            {
                value: "B",
                text: '"제발 나한테 말 걸지 말고 조용히 내 자리만 알려줬으면 좋겠다."',
                sub: "(긴장 백배, 조용한 관종)"
            }
        ]
    },
    {
        id: 2,
        question: "업무 중 예상치 못한 급한 수정 요청이 들어왔다. 당신의 대처는?",
        choices: [
            {
                value: "A",
                text: '"일단 엑셀부터 켜자!"',
                sub: "기존 계획을 빠르게 수정하고 플랜 B를 체계적으로 세운다."
            },
            {
                value: "B",
                text: '"어떻게든 되겠지!"',
                sub: "주변 동료들과 대화하며 유연하고 순발력 있게 문제를 해결한다."
            }
        ]
    },
    {
        id: 3,
        question: "꿀 같은 점심시간! 오늘은 부서 회식이 없는 날이다. 당신의 선택은?",
        choices: [
            {
                value: "A",
                text: '"저번에 새로 온 대리님한테 밥 먹자고 해볼까?"',
                sub: "동료들과 핫플에서 맛집 탐방."
            },
            {
                value: "B",
                text: '"무조건 넷플릭스 보면서 혼밥이지!"',
                sub: "이어폰 꽂고 샌드위치 먹으며 완벽한 재충전."
            }
        ]
    },
    {
        id: 4,
        question: "상사가 약간은 불합리해 보이는 업무 방식을 지시한다면?",
        choices: [
            {
                value: "A",
                text: '"까라면 까야지..."',
                sub: "속으로는 불만이지만 일단 시키는 대로 묵묵히 해낸다."
            },
            {
                value: "B",
                text: '"팀장님, 이 부분은 이렇게 바꾸는 게 효율적이지 않을까요?"',
                sub: "논리적으로 의견을 제시한다."
            }
        ]
    },
    {
        id: 5,
        question: "퇴근 10분 전! 오늘 목표한 일이 아주 조금 남았다.",
        choices: [
            {
                value: "A",
                text: '"이것만 끝내고 깔끔하게 내일 출근하자!"',
                sub: "야근을 조금 하더라도 완벽하게 마무리한다."
            },
            {
                value: "B",
                text: '"내일의 나야 부탁해!"',
                sub: "6시 정각에 컴퓨터를 끄고 미련 없이 칼퇴근한다."
            }
        ]
    }
];

// ==========================================
// 📊 Result Types & Mapping Data
// ==========================================
const scoreMap = {
    q1: {
        A: { type3: 3, type1: 1 },
        B: { type4: 3, type2: 1 }
    },
    q2: {
        A: { type1: 3 },
        B: { type2: 2, type5: 3 }
    },
    q3: {
        A: { type3: 3, type1: 1 },
        B: { type4: 3, type2: 1 }
    },
    q4: {
        A: { type5: 3, type1: 1 },
        B: { type2: 2, type4: 2 }
    },
    q5: {
        A: { type1: 3, type4: 1 },
        B: { type2: 3, type3: 1, type5: 1 }
    }
};

const results = {
    type1: {
        title: '"일이 내 심장, 성과가 내 피"<br><span class="highlight">워커홀릭 불도저</span>',
        subtitle: '목표 지향적이며 성취감에서 에너지를 얻는 미래의 핵심 인재',
        image: 'images/1.jpg',
        features: '당신은 미래의 핵심 인재! 목표 지향적이며 성취감에서 큰 에너지를 얻습니다. 일이 주어지면 끝을 봐야 직성이 풀리며, 꼼꼼하고 체계적인 업무 처리로 상사들의 신임을 한 몸에 받습니다.',
        cautions: '번아웃을 조심하세요! 가끔은 퇴근 후 스스로에게 완전한 휴식을 선물하는 것이 롱런의 비결입니다.'
    },
    type2: {
        title: '"내 사전에 야근은 없다"<br><span class="highlight">효율 1000% 갓생러</span>',
        subtitle: '최소한의 시간으로 최대의 효율을 뽑아내는 워라밸 능력자',
        image: 'images/2.jpg',
        features: '워라밸은 나의 생명! 당신은 최소한의 시간으로 최대의 효율을 뽑아내는 능력자입니다. 불필요한 관행을 싫어하며, 톡톡 튀는 아이디어와 유연함으로 스마트하게 일합니다. 퇴근 후에는 취미 생활로 갓생을 실천합니다.',
        cautions: '너무 칼같은 태도가 때로는 차갑게 보일 수 있습니다. 팀워크가 필요한 순간에는 조금의 양보도 필요합니다.'
    },
    type3: {
        title: '"우리 팀 분위기는 내가 책임진다!"<br><span class="highlight">사내 인싸 마당발</span>',
        subtitle: '삭막한 회사 생활에 윤활유 같은 존재인 인간 비타민',
        image: 'images/3.jpg',
        features: '인간 비타민 그 자체! 탕비실의 지배자이자 사내 소식통입니다. 처음 보는 타 부서 사람과도 5분 만에 절친이 될 수 있는 엄청난 친화력을 가졌습니다. 삭막한 회사 생활에 윤활유 같은 존재로 모두가 당신과 일하고 싶어 합니다.',
        cautions: '사람 챙기느라 정작 내 업무를 놓칠 수 있습니다. \'거절하는 법\'을 배우는 것이 회사 생활의 중요한 키포인트입니다.'
    },
    type4: {
        title: '"조용하지만 강하다"<br><span class="highlight">묵묵한 장인 (프로페셔널)</span>',
        subtitle: '남들의 시선보다 나만의 확고한 기준과 전문성을 추구하는 에이스',
        image: 'images/4.jpeg',
        features: '독립적이고 전문성을 추구하는 타입입니다. 소규모 그룹이나 혼자 일할 때 최고의 퍼포먼스를 냅니다. 남들의 시선보다는 나만의 확고한 기준과 퀄리티가 중요합니다. 떠들썩하지 않지만 중요한 순간에 핵심적인 해결책을 제시하는 에이스입니다.',
        cautions: '동료들은 당신이 무슨 생각을 하는지 궁금해할 수 있습니다. 가끔은 스몰토크로 마음의 문을 열어보세요.'
    },
    type5: {
        title: '"물 흐르듯 살아가는 평화주의자"<br><span class="highlight">스트레스 제로 영혼</span>',
        subtitle: '둥글둥글한 성격으로 스트레스 없는 멘탈 갑 평화주의자',
        image: 'images/5.jpeg',
        features: '둥글둥글, 웬만한 일에는 스트레스를 받지 않는 멘탈 갑! 상사의 잔소리도 한 귀로 듣고 한 귀로 흘리는 놀라운 방어력을 지녔습니다. 모난 데 없는 성격으로 적을 만들지 않으며, 팀 내 평화를 유지하는 든든한 버팀목입니다.',
        cautions: '너무 순응하기만 하면 존재감이 옅어질 수 있습니다. 결정적인 순간에는 나만의 확실한 목소리를 내는 연습이 필요합니다.'
    }
};

// Priority list to break ties cleanly.
// Priority: type3 (인싸) -> type4 (장인) -> type2 (갓생러) -> type5 (평화) -> type1 (불도저)
const tieBreakPriority = ['type3', 'type4', 'type2', 'type5', 'type1'];

// ==========================================
// ⚙️ App State & DOM Elements
// ==========================================
let currentQuestionIndex = 0;
let userAnswers = [];

// Screen Elements
const startScreen = document.getElementById('start-screen');
const questionScreen = document.getElementById('question-screen');
const loadingScreen = document.getElementById('loading-screen');
const resultScreen = document.getElementById('result-screen');

// Interactive Elements
const btnStart = document.getElementById('btn-start');
const btnRestart = document.getElementById('btn-restart');
const btnShare = document.getElementById('btn-share');

const progressIndicator = document.getElementById('progress-indicator');
const currentQNum = document.getElementById('current-q-num');
const qBadgeNum = document.getElementById('q-badge-num');
const questionText = document.getElementById('question-text');

const choiceA = document.getElementById('choice-a');
const choiceB = document.getElementById('choice-b');

const choiceAMain = document.getElementById('choice-a-main');
const choiceASub = document.getElementById('choice-a-sub');
const choiceBMain = document.getElementById('choice-b-main');
const choiceBSub = document.getElementById('choice-b-sub');

// Loading Step Elements
const step1 = document.getElementById('step-1');
const step2 = document.getElementById('step-2');
const step3 = document.getElementById('step-3');

// Result Detail Elements
const resultTitle = document.getElementById('result-title');
const resultDescSub = document.getElementById('result-desc-sub');
const resultImage = document.getElementById('result-image');
const resultFeatures = document.getElementById('result-features');
const resultCautions = document.getElementById('result-cautions');
const toast = document.getElementById('toast');

// ==========================================
// 🚀 Event Listeners & Initialization
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    btnStart.addEventListener('click', startQuiz);
    btnRestart.addEventListener('click', restartQuiz);
    btnShare.addEventListener('click', copyShareLink);
    
    choiceA.addEventListener('click', () => selectAnswer('A'));
    choiceB.addEventListener('click', () => selectAnswer('B'));
});

// ==========================================
// 🛠️ Functions
// ==========================================

function switchScreen(fromScreen, toScreen) {
    fromScreen.classList.remove('active');
    
    // Smooth transition
    setTimeout(() => {
        toScreen.classList.add('active');
    }, 150);
}

function startQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    showQuestion();
    switchScreen(startScreen, questionScreen);
}

function restartQuiz() {
    currentQuestionIndex = 0;
    userAnswers = [];
    switchScreen(resultScreen, startScreen);
}

function showQuestion() {
    const qData = questions[currentQuestionIndex];
    
    // Update progress
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressIndicator.style.width = `${progressPercent}%`;
    currentQNum.textContent = currentQuestionIndex + 1;
    qBadgeNum.textContent = `Q${currentQuestionIndex + 1}`;
    
    // Update text content
    questionText.textContent = qData.question;
    
    const choiceAData = qData.choices[0];
    const choiceBData = qData.choices[1];
    
    choiceAMain.textContent = choiceAData.text;
    choiceASub.textContent = choiceAData.sub;
    
    choiceBMain.textContent = choiceBData.text;
    choiceBSub.textContent = choiceBData.sub;
}

function selectAnswer(ansValue) {
    userAnswers.push(ansValue);
    
    if (currentQuestionIndex < questions.length - 1) {
        // Go to next question with a tiny fade transition
        questionScreen.style.opacity = 0;
        questionScreen.style.transform = 'translateY(-10px)';
        
        setTimeout(() => {
            currentQuestionIndex++;
            showQuestion();
            questionScreen.style.opacity = 1;
            questionScreen.style.transform = 'translateY(0)';
        }, 200);
    } else {
        // Test complete, go to loading screen
        startAnalysis();
    }
}

function startAnalysis() {
    switchScreen(questionScreen, loadingScreen);
    
    // Animate loading text steps
    setTimeout(() => {
        step1.classList.remove('active');
        step2.classList.add('active');
    }, 700);
    
    setTimeout(() => {
        step2.classList.remove('active');
        step3.classList.add('active');
    }, 1400);
    
    // Show results
    setTimeout(() => {
        displayResult();
        switchScreen(loadingScreen, resultScreen);
        
        // Reset loading step classes for next time
        step1.classList.add('active');
        step2.classList.remove('active');
        step3.classList.remove('active');
    }, 2100);
}

function calculateResult() {
    const scores = {
        type1: 0,
        type2: 0,
        type3: 0,
        type4: 0,
        type5: 0
    };
    
    // Calculate raw scores based on answers
    userAnswers.forEach((ans, idx) => {
        const qKey = `q${idx + 1}`;
        const points = scoreMap[qKey][ans];
        for (const type in points) {
            scores[type] += points[type];
        }
    });
    
    // Find max score
    const maxScore = Math.max(...Object.values(scores));
    
    // Find all types with the max score (ties)
    const winners = Object.keys(scores).filter(type => scores[type] === maxScore);
    
    if (winners.length === 1) {
        return winners[0];
    }
    
    // Resolve ties using the priority list
    // Returns the type that appears first in tieBreakPriority among the winners
    return tieBreakPriority.find(type => winners.includes(type));
}

function displayResult() {
    const matchedType = calculateResult();
    const resultData = results[matchedType];
    
    resultTitle.innerHTML = resultData.title;
    resultDescSub.textContent = resultData.subtitle;
    resultImage.src = resultData.image;
    resultImage.alt = resultData.subtitle;
    resultFeatures.textContent = resultData.features;
    resultCautions.textContent = resultData.cautions;
}

function copyShareLink() {
    const dummy = document.createElement('input');
    const text = window.location.href;
    
    document.body.appendChild(dummy);
    dummy.value = text;
    dummy.select();
    document.execCommand('copy');
    document.body.removeChild(dummy);
    
    // Show Toast Notification
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}
