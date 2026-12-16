import bcrypt from 'bcrypt';
import { BcryptAdapter } from './bcrypt-adapter';

const SALT = 12;

jest.mock('bcrypt', () => ({
    async hash (): Promise<string> {
        // eslint-disable-next-line promise/avoid-new
        return new Promise(resolve => {resolve('hash')});
    }
}))

const makeSut = (): BcryptAdapter => new BcryptAdapter(SALT)

describe('Bcrypt Adapter',() => {
    it('Should call bcrypt with correct values', async () => {
        const sut = makeSut();
        const hashSpy = jest.spyOn(bcrypt, 'hash');
        await sut.encrypt('any_value');
        expect(hashSpy).toHaveBeenCalledWith('any_value', SALT);
    })

    it('Should call bcrypt with correct values', async () => {
        const sut = makeSut();
        const hash = await sut.encrypt('any_value');
        expect(hash).toBe('hash');    
    })

    it('Should throw if bcrypt throws', async () => {
        const sut = makeSut();
        // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
        jest.spyOn(bcrypt, 'hash').mockRejectedValueOnce(new Error() as never);
        await expect(sut.encrypt('any_value')).rejects.toThrow();    
    })
}); 