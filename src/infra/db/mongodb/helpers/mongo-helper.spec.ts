import { MongoHelper } from "./mongo-helper"

describe('MongoHelper', () => {
  it('Should throw if MongoClient is not connected', () => {
    const previousClient = MongoHelper.client;
    MongoHelper.client = null;

    try {
      expect(() => MongoHelper.getCollection('account')).toThrow(
        new Error('MongoClient is not connected')
      )
    } finally {
      MongoHelper.client = previousClient;
    }
  });

  it('Should not throw if client is null', async () => {
    MongoHelper.client = null
    await expect(MongoHelper.disconnect()).resolves.toBeUndefined()
  })

  it('Should call close on client when connected', async () => {
    const closeMock = jest.fn().mockResolvedValue(undefined)
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    MongoHelper.client = { close: closeMock } as unknown as typeof MongoHelper.client

    await MongoHelper.disconnect()
    expect(closeMock).toHaveBeenCalledTimes(1)
    
  })
})
