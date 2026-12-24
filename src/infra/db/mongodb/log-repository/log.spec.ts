import { Collection } from "mongodb";
import { MongoHelper } from "../helpers/mongo-helper";
import { LogMongoRepository } from "./log";

const makeSut = (): LogMongoRepository => new LogMongoRepository()

describe('Log Mongo Repository', () => {
    let errorCollection: Collection;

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
        // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
        errorCollection = (await MongoHelper.getCollection('error'))!;
        await errorCollection.deleteMany({});
    })

    it('Should create an error log on success', async () => {
        const sut = makeSut();
        await sut.logError('any_error');
        const count = await errorCollection.countDocuments();
        expect(count).toBe(1);
    })
 })