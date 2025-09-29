document.addEventListener('DOMContentLoaded', function(){
  document.getElementById('year').textContent = new Date().getFullYear();
  const navToggle = document.getElementById('nav-toggle');
  const navList = document.getElementById('nav-list');
  navToggle.addEventListener('click', function(){
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    navList.classList.toggle('show');
  });
  const clearBtn = document.getElementById('clear-form');
  const form = document.getElementById('turno-form');
  const msg = document.getElementById('turno-message');
  clearBtn.addEventListener('click', function(){
    form.reset();
    showToast('Formulario limpiado');
  });
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const data = new FormData(form);
    const nombre = data.get('nombre');
    const especialidad = data.get('especialidad');
    const fecha = data.get('fecha');
    if(!nombre || !especialidad || !fecha){
      announce('Por favor completá todos los campos');
      return;
    }
    announce('Turno solicitado correctamente para ' + nombre + ' ('+especialidad+') el ' + fecha + '.');
    showToast('Turno solicitado');
    form.reset();
  });
  const news = [
    {title: 'Campaña de vacunación antigripal', date: '2025-04-10'},
    {title: 'Nuevo servicio de telemedicina disponible', date: '2025-02-18'},
    {title: 'Renovación del servicio de imágenes', date: '2024-11-12'}
  ];
  const newsList = document.getElementById('news-list');
  news.forEach(n => {
    const li = document.createElement('li');
    li.innerHTML = `<strong>${n.title}</strong> <div class="muted">${n.date}</div>`;
    newsList.appendChild(li);
  });
  function announce(text){
    msg.classList.remove('visually-hidden');
    msg.textContent = text;
    setTimeout(()=>{ msg.classList.add('visually-hidden'); }, 6000);
  }
  function showToast(txt){
    const t = document.getElementById('toast');
    t.textContent = txt;
    t.style.display = 'block';
    setTimeout(()=>{ t.style.display = 'none'; }, 3500);
  }
});