import { MongoHelper } from '../helpers/mongo-helper';
import { AccountMongoRepository } from './account';

describe('Account Mongo Repository', () => {
    beforeAll(async () => {
        if (!process.env.MONGO_URL) {
            throw new Error('MONGO_URL ausente — globalSetup do @shelf/jest-mongodb não injetou a URI')
        }
        await MongoHelper.connect(process.env.MONGO_URL)
    }, 30000)

    afterAll(async () => {
        await MongoHelper.disconnect()
    }, 30000);

    beforeEach(async () => {
        const accountCollection = await MongoHelper.getCollection('accounts');
        await accountCollection?.deleteMany({});
    })

    const makeSut = (): AccountMongoRepository => new AccountMongoRepository()

    it('Should return an account on success', async () => {
        const sut = makeSut();
        const account = await sut.add({
            name: 'any_name',
            email: 'any_email@mail.com',
            password: 'any_password'
        });
        expect(account).toBeTruthy();
        expect(account.id).toBeTruthy();
        expect(account.name).toBe('any_name');
        expect(account.email).toBe('any_email@mail.com');
        expect(account.password).toBe('any_password');
    })

    it('Should throw if Mongo Helper throws', async () => {
        const sut = makeSut();
        jest.spyOn(MongoHelper, 'getCollection').mockImplementationOnce(() => {
            throw new Error()
        })
        const account = {
            name: 'any_name',
            email: 'any_email@mail.com',
            password: 'any_password'
        };
        await expect(sut.add(account)).rejects.toThrow();
    })
})