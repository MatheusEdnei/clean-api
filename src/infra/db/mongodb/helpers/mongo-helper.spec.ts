import { MongoHelper as sut} from "./mongo-helper"

describe('Mongo Helper', () => {

  beforeAll(async () => {
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    await sut.connect(process.env.MONGO_URL!);
  })

  afterAll(async () => {
    await sut.disconnect();
  })

  it('Should reconnect if mongodb is down', async () => {
    let accountCollection = await sut.getCollection('accounts');
    expect(accountCollection).toBeTruthy();
    await sut.disconnect();
    accountCollection = await sut.getCollection('accounts');
    expect(accountCollection).toBeTruthy();

  });

  it.skip('Should throw if MongoClient is not connected', () => {
    const previousClient = sut.client;
    sut.client = null;

    try {
      expect(async () => sut.getCollection('account')).toThrow(
        new Error('MongoClient is not connected')
      )
    } finally {
      sut.client = previousClient;
    }
  });

  it.skip('Should not throw if client is null', async () => {
    sut.client = null
    await expect(sut.disconnect()).resolves.toBeUndefined()
  })

  it.skip('Should call close on client when connected', async () => {
    const closeMock = jest.fn().mockResolvedValue(undefined)
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    sut.client = { close: closeMock } as unknown as typeof sut.client

    await sut.disconnect()
    expect(closeMock).toHaveBeenCalledTimes(1)
    
  })
})
