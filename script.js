// Search and responsive navigation
const search = document.querySelector('#search');
if (search) {
  const cards = [...document.querySelectorAll('.info-card')];
  const empty = document.querySelector('#empty');
  search.addEventListener('input', () => {
    const query = search.value.trim().toLocaleLowerCase('pt-BR');
    let visible = 0;
    cards.forEach(card => {
      const content = (card.dataset.search || '') + ' ' + card.innerText;
      const match = content.toLocaleLowerCase('pt-BR').includes(query);
      card.classList.toggle('hidden', !match);
      if (match) visible++;
    });
    if (empty) empty.style.display = visible ? 'none' : 'block';
  });
}
const menu = document.querySelector('.menu');
const nav = document.querySelector('.navlinks');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    menu.textContent = isOpen ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.textContent = '☰';
  }));
}

// Pesquisa nas publicações das páginas de Novidades e Oportunidades.
// Cada publicação deve usar a classe .blog-publication.
const blogSearchPages = [
    {
        input: document.querySelector('#news-search'),
        list: document.querySelector('[data-search-list="news"]'),
        feedback: document.querySelector('#news-search-feedback'),
        emptyMessage: 'Ainda não há publicação cadastrada.',
        noResultsMessage: 'Nenhuma novidade encontrada. Tente pesquisar por outro termo.'
    },
    {
        input: document.querySelector('#opportunities-search'),
        list: document.querySelector('[data-search-list="opportunities"]'),
        feedback: document.querySelector('#opportunities-search-feedback'),
        emptyMessage: 'Ainda não há publicação cadastrada.',
        noResultsMessage: 'Nenhuma oportunidade encontrada. Tente pesquisar por outro termo.'
    }
];

blogSearchPages.forEach(page => {
    if (!page.input || !page.list || !page.feedback) return;

    const publications = [...page.list.querySelectorAll('.blog-publication')];
    const emptyState = page.list.querySelector('.blog-empty-state');

    function filterPublications() {
        const term = page.input.value.trim().toLocaleLowerCase('pt-BR');
        let visiblePublications = 0;

        publications.forEach(publication => {
            const searchableContent = publication.innerText.toLocaleLowerCase('pt-BR');
            const matches = searchableContent.includes(term);

            publication.classList.toggle('hidden', !matches);
            if (matches) visiblePublications += 1;
        });

        if (publications.length === 0) {
            if (emptyState) emptyState.classList.toggle('hidden', Boolean(term));
            page.feedback.textContent = term ? page.noResultsMessage : ''; 
        } else if (visiblePublications === 0) {
            if (emptyState) emptyState.classList.add('hidden');
            page.feedback.textContent = page.noResultsMessage;
        } else {
            if (emptyState) emptyState.classList.add('hidden');
            page.feedback.textContent = '';
        }
    }

    page.input.addEventListener('input', filterPublications);
    filterPublications();
});

