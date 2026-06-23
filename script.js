
function show(id){const e=document.getElementById(id); e.style.display=e.style.display==='block'?'none':'block'}
function checkQuiz(){let score=0,total=0;document.querySelectorAll('[data-answer]').forEach(q=>{total++;let ans=q.dataset.answer;let chosen=q.querySelector('input:checked');let f=q.querySelector('.feedback');if(chosen&&chosen.value===ans){score++;f.textContent='Correct';f.className='feedback ok'}else{f.textContent='Try again. Correct answer: '+ans;f.className='feedback bad'}});document.getElementById('score').textContent='Score: '+score+' / '+total}
function checkFill(){document.querySelectorAll('[data-fill]').forEach(inp=>{let a=inp.dataset.fill.toLowerCase().trim();let v=inp.value.toLowerCase().trim();inp.style.borderColor=(v===a)?'#16734f':'#9b2c2c'});}
