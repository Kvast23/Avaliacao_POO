export class Cliente {
    constructor(
        private _nome: string,
        private _cpf: string,
        private _dataNascimento: Date
    ) {}

    get nome(): string { return this._nome; }
    get cpf(): string { return this._cpf; }
    get dataNascimento(): Date { return this._dataNascimento; }
}
