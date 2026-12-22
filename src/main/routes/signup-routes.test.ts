import request from 'supertest';
import app from '../config/app';
import { MongoHelper } from '../../infra/db/mongodb/helpers/mongo-helper';

describe('SignUp Routes', () => {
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
    
    test('Should return an account on success', async () => {
        await request(app)
            .post('/api/signup')
            .send({
                name: 'Matheus',
                email: 'matheus@email.com',
                password: '123',
                passwordConfirmation: '123'
            })
            .expect(200);
    })
})