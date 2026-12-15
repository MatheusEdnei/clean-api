import { Encrypter } from "../../protocols/encrypter";
import { DbAddAccount } from "./db-add-account";

interface SutTypes {
    sut: DbAddAccount
    encrypterStub: Encrypter
}

const makeSut = (): SutTypes => {
    class EncryptedStub {
        async encrypt (value: string): Promise<string> {
            // eslint-disable-next-line promise/avoid-new
            return new Promise(resolve => {resolve('hashed_password')});
        }
    }
    const encrypterStub = new EncryptedStub();
    const sut = new DbAddAccount(encrypterStub);

    return {
        sut,
        encrypterStub
    }
}

describe('DbAddAccount Usecase', () => {
    it('Should call Encrypted with correct password', async () => {
        const { sut, encrypterStub } = makeSut();
        const encryptSpy = jest.spyOn(encrypterStub, 'encrypt');
        const accountData = {
            name: 'valid_name',
            email: 'valid_email',
            password: 'valid_password'
        }
        await sut.add(accountData);
        expect(encryptSpy).toHaveBeenCalledWith('valid_password')
    });
});