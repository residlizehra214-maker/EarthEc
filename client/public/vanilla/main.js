// Scroll Animation
const faders = document.querySelectorAll('.fade-in');

const appearOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('appear');
      appearOnScroll.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

faders.forEach(f => appearOnScroll.observe(f));

// Mobile Menu
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

mobileBtn.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Quiz Logic
const quizData = {
  forests: [
    { q: "Dünyanın ən böyük tropik meşəsi hansıdır?", o: ["Konqo", "Amazon", "Tayqa", "Daintree"], a: 1 },
    { q: "Ağaclar hansı qazı udur?", o: ["Oksigen", "Azot", "Karbon dioksid", "Hidrogen"], a: 2 },
    { q: "Meşələrin qırılması nəyə səbəb olur?", o: ["Torpaq eroziyası", "Havanın soyuması", "Su artımı", "Hərçəng xəstəliyi"], a: 0 },
    { q: "Bir ağac ildə təxminən nə qədər CO2 udur?", o: ["1 kq", "22 kq", "100 kq", "500 kq"], a: 1 },
    { q: "Dünyadakı quru heyvanlarının neçə faizi meşələrdə yaşayır?", o: ["20%", "50%", "80%", "95%"], a: 2 },
  ],
  oceans: [
    { q: "Yer səthinin neçə faizi sudur?", o: ["50%", "60%", "71%", "85%"], a: 2 },
    { q: "Okeanların ən böyük çirkləndiricisi nədir?", o: ["Neft", "Plastik", "Kimyəvi maddələr", "Radioaktiv tullantılar"], a: 1 },
    { q: "Böyük Sakit Okean Zibil Yığını harada yerləşir?", o: ["Sakit Okean", "Atlantik Okean", "Hind Okeanı", "Şimal Buzlu Okean"], a: 0 },
    { q: "Mərcan rifləri niyə ağarır?", o: ["Soyuq sudan", "İsti sudan", "Balıq çoxluğundan", "Duzsuzluqdan"], a: 1 },
    { q: "Okeanlar atmosferdəki oksigenin neçə faizini istehsal edir?", o: ["10%", "30%", "50-80%", "90%"], a: 2 },
  ],
  energy: [
    { q: "Hansı enerji növü bərpa olunan deyil?", o: ["Günəş", "Külək", "Kömür", "Su"], a: 2 },
    { q: "Günəş panelləri enerjini nədən alır?", o: ["İstilikdən", "İşıqdan", "Küləkdən", "Səsdən"], a: 1 },
    { q: "Qlobal istiləşməyə ən çox səbəb olan sektor hansıdır?", o: ["Nəqliyyat", "Enerji istehsalı", "Kənd təsərrüfatı", "Tullantılar"], a: 1 },
    { q: "Hansı ölkə geotermal enerjidən ən çox istifadə edir?", o: ["İslandiya", "Misir", "Braziliya", "Polşa"], a: 0 },
    { q: "LED lampalar ənənəvi lampalardan neçə faiz daha az enerji sərf edir?", o: ["10%", "25%", "50%", "75-80%"], a: 3 },
  ]
};

let currentCategory = 'forests';
let userAnswers = {};

const quizContainer = document.getElementById('quiz-container');
const tabs = document.querySelectorAll('.tab-btn');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentCategory = tab.dataset.tab;
    userAnswers = {}; // Reset answers for new tab
    renderQuiz();
  });
});

function renderQuiz() {
  const questions = quizData[currentCategory];
  let html = '';
  
  questions.forEach((q, idx) => {
    html += `
      <div class="question-item">
        <h3>${idx + 1}. ${q.q}</h3>
        <div class="options">
          ${q.o.map((opt, optIdx) => `
            <button class="option-btn" onclick="selectOption(${idx}, ${optIdx}, this)">${opt}</button>
          `).join('')}
        </div>
      </div>
    `;
  });

  html += `
    <div class="quiz-controls">
      <button class="btn-primary" onclick="checkAnswers()">Nəticəni Göstər</button>
    </div>
    <div id="quiz-result" style="margin-top: 20px; font-size: 20px; font-weight: bold; color: var(--accent-color);"></div>
  `;

  quizContainer.innerHTML = html;
}

window.selectOption = (qIdx, optIdx, btn) => {
  // Remove selected from siblings
  const parent = btn.parentElement;
  const siblings = parent.querySelectorAll('.option-btn');
  siblings.forEach(s => s.classList.remove('selected'));
  
  // Select this
  btn.classList.add('selected');
  userAnswers[qIdx] = optIdx;
};

window.checkAnswers = () => {
  const questions = quizData[currentCategory];
  let score = 0;
  const allOptions = document.querySelectorAll('.options');

  questions.forEach((q, idx) => {
    const selected = userAnswers[idx];
    const optionsDiv = allOptions[idx];
    const btns = optionsDiv.querySelectorAll('.option-btn');

    btns.forEach((btn, btnIdx) => {
      btn.disabled = true;
      if (btnIdx === q.a) {
        btn.classList.add('correct');
      }
      if (selected === btnIdx && selected !== q.a) {
        btn.classList.add('wrong');
      }
    });

    if (selected === q.a) score++;
  });

  document.getElementById('quiz-result').innerText = `Sizin Nəticəniz: ${score} / 5`;
};

// Initial Render
renderQuiz();

// Form Handling
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Mesajınız göndərildi! 🌿');
  e.target.reset();
});
