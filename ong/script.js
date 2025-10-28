const equipes = [
    {
        nome: "David Willian de Carvalho",
        cargo: "Coordenador Geral",
        detalhes: "Lidera a organização com foco em impacto social."
    },
    {
        nome: "Marcella Silva Borba de Carvalho",
        cargo: "Gerente de Projetos",
        detalhes: "Gerencia projetos com dedicação e eficiência."
    },
    {
        nome: "Heitor Ribeiro",
        cargo: "Assistente Voluntário",
        detalhes: "Apoia nas atividades operacionais da ONG."
    },
    {
        nome: "Suely Aparecida Borba",
        cargo: "Voluntária",
        detalhes: "Contribui com paixão para as causas sociais."
    }
];

 // Função para criar os cards
        function criarCards() {
            const container = document.getElementById('container-equipes');
            equipes.forEach((equipe, index) => {
                const card = document.createElement('div');
                card.className = 'card-equipe';
                card.innerHTML = `
                    
                    <div class="nome-equipe">${equipe.nome}</div>
                    <div class="cargo-equipe">${equipe.cargo}</div>
                    <div class="detalhes-equipe" id="detalhes-${index}">
                        ${equipe.detalhes}
                    </div>
                `;
                
                // Interatividade: Toggle de detalhes ao clicar
                card.addEventListener('click', () => {
                    const detalhes = document.getElementById(`detalhes-${index}`);
                    detalhes.classList.toggle('show');
                });

                container.appendChild(card);
            });
        }

        // Inicializa ao carregar a página
        window.addEventListener('load', criarCards);




// Função de login atualizada

function login(event) {
    event.preventDefault(); // Previne o submit padrão do form
    const user = document.getElementById("username").value;
    const pass = document.getElementById("password").value;
    const role = document.getElementById("role").value;
    const message = document.getElementById("message");

    // Exemplo de usuário fixo (expanda para mais usuários/roles)
    const userValido = "admin";
    const senhaValida = "1234";

    if (user === userValido && pass === senhaValida && role) {
        // Armazena o papel no localStorage
        localStorage.setItem('userRole', role);
        message.style.color = "green";
        message.textContent = "Login bem-sucedido! Redirecionando...";

        // Redireciona baseado no papel
        const dashboardUrl = role === 'admin' ? 'dashboard-admin.html' : 
                             role === 'gerente' ? 'dashboard-gerente.html' : 
                             'dashboard-voluntario.html';
        
        setTimeout(() => window.location.href = dashboardUrl, 1000);
    } else {
        message.textContent = "Usuário, senha ou papel incorretos!";
    }
}

// ... (resto do código) ...
    
