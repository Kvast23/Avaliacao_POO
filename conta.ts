export class Conta {
    private operacoes: any[] = [];
    private idOp: number = 1;

    constructor(
        public numero: string,
        public saldo: number,
        public limite: number
    ) {}

    depositar(valor: number): any {
        this.saldo += valor;
        const op = this.criarOp("CRÉDITO", valor, `Depósito na conta ${this.numero}`);
        this.operacoes.unshift(op);
        return op;
    }

    sacar(valor: number): any {
        if (this.saldo - valor >= -this.limite) {
            this.saldo -= valor;
            return this.criarOp("DÉBITO", valor, `Saque na conta ${this.numero}`);
        } else {
            return this.criarOp("FALHA", valor, `Saque não autorizado: limite excedido`);
        }
    }

    transferir(destino: Conta, valor: number): any[] {
        if (this.saldo - valor >= -this.limite) {
            this.saldo -= valor;
            destino.saldo += valor;
            
            const op1 = this.criarOp("DÉBITO", valor, `Transferência para conta ${destino.numero}`);
            const op2 = destino.criarOp("CRÉDITO", valor, `Transferência recebida da conta ${this.numero}`);
            
            return [op1, op2];
        } else {
            const op = this.criarOp("FALHA", valor, `Falha na transferência: limite excedido`);
            return [op];
        }
    }

    getOperacoes(): any[] {
        return this.operacoes;
    }

    private criarOp(tipo: string, valor: number, descricao: string): any {
        const op = new (require('./operacao').Operacao)(this.idOp++, this, tipo, valor, descricao);
        this.operacoes.unshift(op);
        return op;
    }
}
