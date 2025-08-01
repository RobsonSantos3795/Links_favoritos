document.addEventListener('DOMContentLoaded', () => {
    const linkForm = document.getElementById('linkForm');
    const linksList = document.getElementById('linksList');
    const noLinksMessage = document.getElementById('noLinksMessage');

    // Carregar links do Local Storage
    const loadLinks = () => {
        const links = JSON.parse(localStorage.getItem('favoriteLinks')) || [];
        linksList.innerHTML = '';
        if (links.length > 0) {
            noLinksMessage.style.display = 'none';
            links.forEach(link => {
                addLinkToDOM(link.name, link.url);
            });
        } else {
            noLinksMessage.style.display = 'block';
        }
    };

    // Adicionar um link ao DOM (interface)
    const addLinkToDOM = (name, url) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>
            <button class="delete-btn">Excluir</button>
        `;
        linksList.appendChild(li);

        // Adicionar evento para o botão de exclusão
        li.querySelector('.delete-btn').addEventListener('click', () => {
            removeLink(name, url);
        });
    };

    // Salvar links no Local Storage
    const saveLinks = (links) => {
        localStorage.setItem('favoriteLinks', JSON.stringify(links));
        loadLinks();
    };

    // Adicionar um novo link
    const addLink = (name, url) => {
        const links = JSON.parse(localStorage.getItem('favoriteLinks')) || [];
        // Evitar links duplicados
        const isDuplicate = links.some(link => link.url === url);
        if (!isDuplicate) {
            links.push({ name, url });
            saveLinks(links);
        } else {
            alert('Este link já foi adicionado!');
        }
    };

    // Remover um link
    const removeLink = (name, url) => {
        let links = JSON.parse(localStorage.getItem('favoriteLinks')) || [];
        links = links.filter(link => !(link.name === name && link.url === url));
        saveLinks(links);
    };

    // Lidar com o envio do formulário
    linkForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const linkName = document.getElementById('linkName').value;
        const linkUrl = document.getElementById('linkUrl').value;

        addLink(linkName, linkUrl);

        // Limpar o formulário
        linkForm.reset();
    });

    // Carregar os links na inicialização
    loadLinks();
});