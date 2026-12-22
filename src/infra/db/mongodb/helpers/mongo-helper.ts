import { Collection, MongoClient } from 'mongodb';

export const MongoHelper = {
    client: null as MongoClient | null,
    // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
    url: null as unknown as string,
    async connect (url: string): Promise<void> {
        this.url = url;
        this.client = await MongoClient.connect(url, {
            serverSelectionTimeoutMS: 5000,
            connectTimeoutMS: 5000
        })
    },

    async disconnect (): Promise<void> {
        await this.client?.close();
        this.client = null;
    },

    async getCollection (name: string): Promise<Collection | undefined> {
        if (!this.client) {
            await this.connect(this.url);
        }

        return this.client?.db().collection(name);
    },

    map: (collection: any): any => {
        const { _id, ...collectionWithoutId } = collection;
        // eslint-disable-next-line prefer-object-spread
        return Object.assign({}, collectionWithoutId, { id: _id });
    }
}