export class Banco {
    private _contas: any[] = [];
    private _clientes: any[] = [];
    private _operacoes: any[] = [];

    inserirCliente(cliente: any): void {
        this._clientes.push(cliente);
    }

    inserirConta(conta: any): void {
        this._contas.push(conta);
    }

    associarContaCliente(numeroConta: string, cpfCliente: string): void {
        console.log(`Associando conta ${numeroConta} ao cliente ${cpfCliente}`);
    }

    sacar(numeroConta: string, valor: number): void {
        const conta = this._contas.find((c: any) => c.numero === numeroConta);
        if (conta) {
            const operacao = conta.sacar(valor);
            this._operacoes.unshift(operacao);
        }
    }

    depositar(numeroConta: string, valor: number): void {
        const conta = this._contas.find((c: any) => c.numero === numeroConta);
        if (conta) {
            const operacao = conta.depositar(valor);
            this._operacoes.unshift(operacao);
        }
    }

    transferir(numeroOrigem: string, numeroDestino: string, valor: number): void {
        const contaOrigem = this._contas.find((c: any) => c.numero === numeroOrigem);
        const contaDestino = this._contas.find((c: any) => c.numero === numeroDestino);
        
        if (contaOrigem && contaDestino) {
            const operacoes = contaOrigem.transferir(contaDestino, valor);
            operacoes.forEach((op: any) => {
                this._operacoes.unshift(op);
            });
        }
    }

    consultarExtratoConta(numeroConta: string): any[] {
        const conta = this._contas.find((c: any) => c.numero === numeroConta);
        return conta ? conta.operacoes : [];
    }

    consultarExtratoCliente(cpf: string): any[] {
        const todasOperacoes: any[] = [];
        this._contas.forEach((conta: any) => {
            todasOperacoes.push(...conta.operacoes);
        });
        return todasOperacoes;
    }

    consultarExtratoGeral(): any[] {
        return this._operacoes;
    }
}
