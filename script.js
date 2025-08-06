class Parquimetro {
      constructor(valor) {
        this.valor = valor;
        this.tempoTotal = 0;
        this.troco = 0;
        this.tabela = [
          { preco: 3.00, tempo: 120 },
          { preco: 1.75, tempo: 45 },
          { preco: 1.00, tempo: 30 }
        ];
      }

      calcular() {
        let restante = this.valor;

        for (let item of this.tabela) {
          while (restante >= item.preco) {
            this.tempoTotal += item.tempo;
            restante -= item.preco;
            restante = parseFloat(restante.toFixed(2)); // Corrige casas decimais
          }
        }

        this.troco = restante;
      }

      resultado() {
        this.calcular();
        if (this.tempoTotal === 0) {
          return `Valor insuficiente para estacionar. Troco: R$ ${this.troco.toFixed(2)}`;
        } else {
          return `Tempo total: ${this.tempoTotal} minutos<br>Troco: R$ ${this.troco.toFixed(2)}`;
        }
      }
    }

    function calcularTempo() {
      const valorInput = parseFloat(document.getElementById("valor").value);
      const resultadoDiv = document.getElementById("resultado");

      if (isNaN(valorInput) || valorInput <= 0) {
        resultadoDiv.innerHTML = "Por favor, insira um valor válido.";
        return;
      }

      const parquimetro = new Parquimetro(valorInput);
      resultadoDiv.innerHTML = parquimetro.resultado();
    }