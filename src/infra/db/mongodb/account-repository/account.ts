import { AddAccountRepository } from "../../../../data/protocols/add-account-repository";
import { AccountModel } from "../../../../domain/models/account";
import { AddAccountModel } from "../../../../domain/usecases/add-account";
import { MongoHelper } from "../helpers/mongo-helper";

export class AccountMongoRepository implements AddAccountRepository {
    async add (accountData: AddAccountModel): Promise<AccountModel> {
        const accountCollection = await MongoHelper.getCollection('account');
        const result = await accountCollection?.insertOne(accountData)
        const account = {
            _id: result?.insertedId.toHexString(),
            name: accountData.name,
            email: accountData.email,
            password: accountData.password
        }

        // eslint-disable-next-line @typescript-eslint/no-unsafe-type-assertion
        return MongoHelper.map(account) as AccountModel;
    }
}