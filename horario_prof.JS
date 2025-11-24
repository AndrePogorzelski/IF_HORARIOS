// Variável global para armazenar a lista de professores
let professores = [];

// Função que será chamada da página principal para receber a lista de professores
function definirHorarios(listaProfessores) {
    professores = listaProfessores;
    console.log("Lista de professores recebida:", professores);
    
    // Aqui você pode adicionar qualquer lógica adicional de inicialização
    alert(`Lista de professores recebida com ${professores.length} professores`);
}

// Exemplo de dados para teste (remova quando estiver recebendo os dados da página principal)
// professores = ["João Silva", "Maria Santos", "Pedro Almeida", "Ana Costa"];