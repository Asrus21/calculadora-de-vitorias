let vitorias = 51;
let derrotas = 50;
let nivel;

const saldoRankeadas = vitorias - derrotas;
const jogador = "Asrus";

function saldoVitorias() {
    if (saldoRankeadas < 10) {
        nivel = "Ferro";
    } else if (saldoRankeadas >= 11 && saldoRankeadas <= 20) {
        nivel = "Bronze";
    } else if (saldoRankeadas >= 21 && saldoRankeadas <= 50) {
        nivel = "Prata";
    } else if (saldoRankeadas >= 51 && saldoRankeadas <= 80) {
        nivel = "Ouro";
    } else if (saldoRankeadas >= 81 && saldoRankeadas <= 90) {
        nivel = "Diamante";
    } else if (saldoRankeadas >= 91 && saldoRankeadas <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }
    return saldoRankeadas;
}

console.log(`O Herói "${jogador}" tem de saldo de ${saldoVitorias()} vitória(s) e está no nível de ${nivel}`);