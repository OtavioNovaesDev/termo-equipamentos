// Campos editáveis direto no computador: nome, cargo, equipamentos e data
  document.querySelectorAll('.field span, tbody td:not(:first-child), .date span').forEach(function (el) {
    el.contentEditable = 'true';
    el.spellcheck = false;
  });
  // Dicas nos campos vazios
  var ph = ['Digite o nome do colaborador', 'Digite o cargo ou setor'];
  document.querySelectorAll('.field span').forEach(function (el, i) { el.dataset.ph = ph[i] || ''; });
  document.querySelectorAll('tbody tr:first-child td:not(:first-child)').forEach(function (el, i) {
    el.dataset.ph = ['Ex.: Notebook', 'Ex.: Dell Latitude'][i];
  });

  var CO = {
    greens: { name: 'Greens', site: 'greens-corp.com', logo: 'img/logo-greens-white.png' },
    be4hope: { name: 'be.4hope', site: 'be4hope.com.br', logo: 'img/logo-be4hope-white.png' }
  };
  function setCo(id) {
    var c = CO[id];
    document.body.classList.toggle('be4hope', id === 'be4hope');
    document.getElementById('logo').src = c.logo; document.getElementById('logo').alt = c.name; document.getElementById('logo2').src = c.logo; document.getElementById('logo2').alt = c.name;
    document.querySelectorAll('.co-name').forEach(function (e) { e.textContent = c.name; });
    document.querySelectorAll('.co-site').forEach(function (e) { e.textContent = c.site; });
    document.querySelectorAll('.switch button').forEach(function (b) { b.classList.toggle('on', b.dataset.co === id); });
    document.title = (document.querySelector('h1').textContent.indexOf('Devolu') >= 0 ? 'Termo de Devolução - ' : 'Termo de Responsabilidade - ') + c.name;
  }
  document.querySelectorAll('.switch button').forEach(function (b) { b.onclick = function () { setCo(b.dataset.co); }; });
  setCo(new URLSearchParams(location.search).get('empresa') === 'be4hope' ? 'be4hope' : 'greens');
