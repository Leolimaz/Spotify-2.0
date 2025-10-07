const apiUrl = "http://localhost:5006/api/musicas";
const form = document.getElementById("form-musica");
const listaMusicas = document.getElementById("lista-musicas");
const audioPlayer = document.getElementById("audio-player");

// Carrega músicas do backend
async function carregarMusicas() {
  listaMusicas.innerHTML = "";
  try {
    const response = await fetch(apiUrl);
    const musicas = await response.json();

    musicas.forEach(m => {
      const div = document.createElement("div");
      div.classList.add("musica");
      div.innerHTML = `
        <img src="http://localhost:5006${m.caminhoCapa || '/uploads/default.png'}" class="capa">
        <div class="info">
          <span><b>${m.titulo}</b> - ${m.artista} [${m.tipo}]</span>
          <div>
            <button onclick="tocarMusica('${m.caminhoArquivo}')">▶</button>
            <button onclick="excluirMusica(${m.id})">🗑️</button>
          </div>
        </div>
      `;
      listaMusicas.appendChild(div);
    });
  } catch (error) {
    console.error("Erro ao carregar músicas:", error);
    listaMusicas.innerHTML = "<p>Não foi possível carregar as músicas.</p>";
  }
}

// Tocar música
function tocarMusica(caminho) {
  audioPlayer.src = "http://localhost:5006" + caminho;
  audioPlayer.play();
}

// Excluir música
async function excluirMusica(id) {
  await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  carregarMusicas();
}

// Enviar música + capa
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData();
  formData.append("titulo", document.getElementById("titulo").value);
  formData.append("artista", document.getElementById("artista").value);
  formData.append("tipo", document.getElementById("tipo").value);
  formData.append("arquivo", document.getElementById("arquivo").files[0]);
  formData.append("capa", document.getElementById("capa").files[0]); // capa

  try {
    await fetch(apiUrl + "/upload", {
      method: "POST",
      body: formData
    });
    form.reset();
    carregarMusicas();
  } catch (error) {
    console.error("Erro ao enviar música:", error);
  }
});

// Inicializa
carregarMusicas();
``
