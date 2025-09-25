let playlist = [];

function addMusica() {
  const nome = document.getElementById('nomeMusica').value;
  const artista = document.getElementById('nomeArtista').value;

  if (nome && artista) {
    playlist.push({ nome, artista });
    atualizarPlaylist();
    document.getElementById('nomeMusica').value = '';
    document.getElementById('nomeArtista').value = '';
  } else {
    alert('Adicione novo nome de música e do artista.');
  }
}

function atualizarPlaylist() {
  const lista = document.getElementById('playlist');
  lista.innerHTML = '';

  playlist.forEach((musica, index) => {
    const item = document.createElement('li');
    item.innerHTML = `
      <strong>${musica.nome}</strong> - ${musica.artista}
      <button onclick="editarMusica(${index})">Editar</button>
      <button onclick="removerMusica(${index})">Remover</button>
    `;
    lista.appendChild(item);
  });
}

function editarMusica(index) {
  const novaMusica = prompt('Novo nome da música:', playlist[index].nome);
  const novoArtista = prompt('Novo nome do artista:', playlist[index].artista);

  if (novaMusica && novoArtista) {
    playlist[index].nome = novaMusica.trim();
    playlist[index].artista = novoArtista.trim();
    atualizarPlaylist();
  }
}

function removerMusica(index) {
  if (confirm('Tem certeza que deseja remover esta música?')) {
    playlist.splice(index, 1);
    atualizarPlaylist();
  }
}