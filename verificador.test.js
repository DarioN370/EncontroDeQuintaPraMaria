const isMaiorDeIdade = require('./verificador');

test('Deve retornar TRUE para uma idade maior que 20', ()=> {
    expect(isMaiorDeIdade(20)).toBe(true)
});