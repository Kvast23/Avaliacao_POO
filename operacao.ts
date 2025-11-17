export class Operacao {
    constructor(
        private _id: number,
        private _conta: any,
        private _tipo: string,
        private _valor: number,
        private _descricao: string,
        private _dataHora: Date = new Date()
    ) {}

    get id(): number {
        return this._id;
    }

    get conta(): any {
        return this._conta;
    }

    get tipo(): string {
        return this._tipo;
    }

    get valor(): number {
        return this._valor;
    }

    get descricao(): string {
        return this._descricao;
    }

    get dataHora(): Date {
        return this._dataHora;
    }

    set descricao(texto: string) {
        this._descricao = texto;
    }
}
