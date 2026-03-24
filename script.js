let Nome = prompt("DIgite seu nome");
let idade = Number(prompt("Qual sua idade?"));
let possuiCadastro = prompt("Possui cadastro? (S/N)");
let possuiAutorizacao = prompt("Possui autorização? (S/N)");
let estaAcompanhado = prompt("Você está acompanhado? (S/N)");

if (possuiCadastro === "N" || possuiCadastro === "n") {
    alert("Acesso negado: usuário não está cadastrado.");
} else { 
    if (idade >= 18) {
    alert ("Acesso liberado.");
    } 
    else {
        alert ("Iniciando validação adicional...");
        if (estaAcompanhado === "S" || estaAcompanhado === "s") {
            alert ("Permitir entrada com restrição/responsável.");
        } else {
            alert ("Acesso negado: menor desacompanhado.");
        }
    }
}