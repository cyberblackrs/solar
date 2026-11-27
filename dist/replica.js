document.addEventListener('DOMContentLoaded',()=>{
  document.querySelectorAll('form').forEach(form=>form.addEventListener('submit',event=>{
    event.preventDefault();
    let result=form.querySelector('[data-local-status]');
    if(!result){result=document.createElement('p');result.dataset.localStatus='true';result.setAttribute('role','status');form.appendChild(result);}
    result.textContent='Esta é uma cópia de demonstração. Nenhuma mensagem foi enviada.';
  }));
  const menu=document.querySelector('.hamburger');
  if(menu){menu.setAttribute('role','button');menu.setAttribute('tabindex','0');menu.setAttribute('aria-label','Abrir menu');menu.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();menu.click();}});}
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.menu-overlay.open'))menu?.click();});

  const phaseCards = document.querySelectorAll('.dot-phase');
  for (const card of phaseCards) {
    const button = card.querySelector('button');
    const setExpanded = expanded => {
      button.setAttribute('aria-expanded', String(expanded));
      card.classList.toggle('is-expanded', expanded);
    };

    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') setExpanded(true);
    });
    card.addEventListener('pointerleave', event => {
      if (event.pointerType === 'mouse') setExpanded(false);
    });
    button.addEventListener('click', () => setExpanded(!card.classList.contains('is-expanded')));
    button.addEventListener('keydown', event => {
      if (event.key === 'Escape') setExpanded(false);
    });
  }
});
