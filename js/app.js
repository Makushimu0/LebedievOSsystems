const title = 'Три системи'
const introduction = 'Привіт! Мені цікаво, як працюють комп’ютери. Тут я покажу, чим відрізняються Windows, macOS і Linux.'
const biography = 'Мене звати Лебедєв Максим. Я навчаюся в 11-Б класі. Я вивчаю веброзробку й створюю цей сайт у VS Code. Мені хотілося показати, як відрізняються три операційні системи, починаючи з робочого столу. Натискай на значки на панелі застосунків, щоб дізнатися більше.'

const systems = {
 win: ['Windows','windows11',
 'Windows підійде, якщо ти граєш на ПК, працюєш у Microsoft Office або самостійно збираєш комп’ютер. Для більшості пристроїв легко знайти драйвери.',
 '1985|Windows 1.0 вийшла як графічна оболонка для MS-DOS. Програми відкривалися у вікнах.|1995|У Windows 95 з’явилися меню «Пуск» і панель завдань.|2021|У Windows 11 значки на панелі завдань за замовчуванням розташовані по центру.',
 ['Великий вибір ігор і програм','Сумісність із багатьма принтерами, відеокартами та іншими пристроями','Можна підібрати комп’ютер під свій бюджет'],
 ['Для нового ПК може знадобитися платна ліцензія','Іноді через оновлення доводиться перезавантажувати комп’ютер у незручний момент','Деякі старі ПК не відповідають вимогам Windows 11']],
 mac: ['macOS','apple',
 'macOS варто спробувати, якщо ти вже користуєшся iPhone або хочеш створювати застосунки для пристроїв Apple. Наприклад, можна скопіювати текст на телефоні й вставити його на Mac.',
 '1984|На першому Macintosh можна було керувати файлами за допомогою миші, вікон і значків.|2001|Вийшла Mac OS X на основі Unix із панеллю Dock.|2020|Apple почала оснащувати комп’ютери Mac власними процесорами серії M.',
 ['Зручний обмін файлами через AirDrop','Вбудовані інструменти для роботи з фото, відео й музикою','Середовище Xcode для розробки застосунків для iOS і macOS'],
 ['Система призначена для комп’ютерів Apple','Деякі популярні ігри не виходять на Mac','У багатьох моделях після купівлі не можна збільшити обсяг оперативної пам’яті']],
 linux: ['Linux','linux',
 'Linux — це ядро, на основі якого створюють різні операційні системи. Тут показано Ubuntu. Вона підійде, якщо тебе цікавлять програмування й налаштування комп’ютера. Ubuntu можна запустити з флешки ще до встановлення.',
 '1991|Лінус Торвальдс опублікував першу версію ядра Linux.|2004|З’явилася Ubuntu — дистрибутив на основі Debian зі спрощеним процесом встановлення.|2017|Починаючи з Ubuntu 17.10, основним робочим середовищем знову стало GNOME.',
 ['Ubuntu можна безкоштовно завантажити й установити','Можна змінювати робоче середовище та його вигляд','Зручно встановлювати інструменти розробки зі сховищ програм'],
 ['Немає офіційних настільних версій Photoshop і Microsoft Word','Деякі мережеві ігри із захистом від шахрайства не запускаються','Для окремих пристроїв доводиться налаштовувати драйвери вручну']]
}
const $ = s => document.querySelector(s)
$('#intro').textContent = introduction
$('#about').textContent = biography
$('#bio').onclick = () => $('dialog').showModal()
$('#dismiss').onclick = () => $('dialog').close()
for (const [key,[name,icon]] of Object.entries(systems)) {
 $('#choices').innerHTML += `<a href="#${key}"><img src="images/icons/${icon}.svg" alt="">${name}<span>↗</span></a>`
}
const labels = ['Огляд','Історія','Переваги','Недоліки']
const paths = ['M3 4H21V17H3ZM8 21H16M12 17V21','M3 12A9 9 0 1 0 6 5L3 8M3 3V8H8M12 7V12L16 14','M5 12L10 17L20 6','M5 12H19']
labels.forEach((label,i)=>{
 const b = document.createElement('button')
 b.innerHTML = `<svg viewBox="0 0 24 24"><path d="${paths[i]}"/></svg>${label}`
 b.onclick = ()=>openApp(i)
 $('#dock').append(b)
})
function openApp(i){
 const [name,icon,...pages] = systems[document.body.className]
 $('article').hidden = false
 $('article').scrollTop = 0
 $('#caption').textContent = labels[i]
 $('#logo').src = 'images/icons/' + (icon==='linux'?'ubuntu':icon)+'.svg'
 $('article h2').textContent = i ? labels[i] : name + (icon==='linux'?' / Ubuntu':'')
 const page = pages[i]
 if(i===1){
  const parts = page.split('|')
  $('#copy').innerHTML = [0,2,4].map(j=>`<p><b>${parts[j]}</b> ${parts[j+1]}</p>`).join('')
 } else $('#copy').innerHTML = i ? '<ul>'+page.map(x=>'<li>'+x+'</li>').join('')+'</ul>' : page
 document.querySelectorAll('#dock button').forEach((b,j)=>b.classList.toggle('active',i===j))
}
function route(){
 const key = location.hash.slice(1)
 const valid = Object.hasOwn(systems,key)
 document.body.className = valid ? key : ''
 $('#home').hidden = valid
 $('#desktop').hidden = !valid
 document.title = title
 if(valid){
  $('#system').textContent = key==='linux'?'Ubuntu':systems[key][0]
  document.title = systems[key][0]+' — '+title
  openApp(0)
 }
}
$('#closeWindow').onclick = ()=>{
 $('article').hidden = true
 $('#dock .active')?.classList.remove('active')
}
function tick(){
 document.querySelectorAll('time').forEach(t=>t.textContent=new Date().toLocaleTimeString('uk-UA',{hour:'2-digit',minute:'2-digit'}))
}
tick()
setInterval(tick,1000)
window.onhashchange = route
route()
