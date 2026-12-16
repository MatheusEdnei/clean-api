import bcrypt from 'bcrypt';
import { BcryptAdapter } from './bcrypt-adapter';

jest.mock('bcrypt', () => ({
    async hash (): Promise<string> {
        // eslint-disable-next-line promise/avoid-new
        return new Promise(resolve => {resolve('hash')});
    }
}))
describe('Bcrypt Adapter',() => {
    it('Should call bcrypt with correct values', async () => {
        const SALT = 12;
        const sut = new BcryptAdapter(SALT);
        const hashSpy = jest.spyOn(bcrypt, 'hash');
        await sut.encrypt('any_value');
        expect(hashSpy).toHaveBeenCalledWith('any_value', SALT);
    })

    it('Should call bcrypt with correct values', async () => {
        const SALT = 12;
        const sut = new BcryptAdapter(SALT);
        const hash = await sut.encrypt('any_value');
        expect(hash).toBe('hash');    
    })
}); 