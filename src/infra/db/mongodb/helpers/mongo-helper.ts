import { Collection, MongoClient } from 'mongodb';

export const MongoHelper = {
    client: null as MongoClient | null,
    async connect (url: string): Promise<void> {
        this.client = await MongoClient.connect(url, {
            serverSelectionTimeoutMS: 5000,
            connectTimeoutMS: 5000
        })
    },

    async disconnect (): Promise<void> {
        await this.client?.close();
    },

    getCollection (name: string): Collection {
        if (!this.client) {
            throw new Error('MongoClient is not connected')
        }

        return this.client.db().collection(name);
    },

    map: (collection: any): any => {
        const { _id, ...collectionWithoutId } = collection;
        // eslint-disable-next-line prefer-object-spread
        return Object.assign({}, collectionWithoutId, { id: _id });
    }
}