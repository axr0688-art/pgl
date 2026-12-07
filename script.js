document.addEventListener('DOMContentLoaded',()=>{
  const menu=document.querySelector('.menu-toggle'), links=document.querySelector('.nav-links');
  if(menu&&links) menu.addEventListener('click',()=>links.classList.toggle('open'));

  const hearts=document.querySelector('.floating-hearts');
  if(hearts){for(let i=0;i<12;i++){const h=document.createElement('span');h.className='float-heart';h.textContent=['♡','♥','✦'][i%3];h.style.left=(Math.random()*100)+'%';h.style.animationDuration=(9+Math.random()*9)+'s';h.style.animationDelay=(-Math.random()*15)+'s';h.style.fontSize=(13+Math.random()*15)+'px';hearts.appendChild(h);}}

  const jokes=[
    'If being adorable was a sport, Bunny would have 47 Olympic gold medals. 🥇',
    'I asked the moon who shines brightest. It said: please stop asking obvious questions. 🌙',
    'Breaking news: local cutie caught being cute AGAIN. Investigation ongoing. 🐰',
    'Are you a charger? Because my energy goes from 2% to 100% when you show up. 🔋',
    'You are like Wi-Fi: when you are around, everything connects. 📶',
    'I tried to act normal today. It lasted approximately 3 seconds. 🤡'
  ];
  const jokeBtn=document.getElementById('jokeBtn'), jokeResult=document.getElementById('jokeResult');
  if(jokeBtn) jokeBtn.addEventListener('click',()=>{jokeResult.textContent=jokes[Math.floor(Math.random()*jokes.length)];});

  document.querySelectorAll('.envelope').forEach(btn=>btn.addEventListener('click',()=>{const box=document.getElementById('noteDisplay');if(box)box.textContent=btn.dataset.note;}));

  const surprises=[
    ['A giant virtual hug!','Imagine the warmest teddy-bear hug. SQUEEEZE! 🧸'],
    ['Official reminder','You are loved, appreciated, and ridiculously precious. 💗'],
    ['Tiny mission','Drink some water, stretch your shoulders, and accept this kiss: muah! 💋'],
    ['Breaking news!','Bunny has been voted the world’s most huggable human. No objections allowed. 🏆'],
    ['A pocket full of sunshine','May something unexpectedly lovely happen to you today. ☀️'],
    ['One free silly dance','Please do a tiny dance. Yes, right now. I am watching in spirit. 💃']
  ];
  const surpriseBtn=document.getElementById('surpriseBtn');
  if(surpriseBtn) surpriseBtn.addEventListener('click',()=>{const s=surprises[Math.floor(Math.random()*surprises.length)];document.getElementById('surpriseTitle').textContent=s[0];document.getElementById('surpriseText').textContent=s[1];});

  document.querySelectorAll('.quiz-option').forEach(btn=>btn.addEventListener('click',()=>{document.getElementById('quizResult').textContent='Correct! Your only responsibility is to be loved and eat snacks. 💗';}));
});