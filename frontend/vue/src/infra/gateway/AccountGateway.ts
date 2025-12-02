import HttpClient from "../http/HttpClient";

export default interface AccountGateway {
    signup (input: Input): Promise<Output>
}

export class AccountGatewayHttp implements AccountGateway {

    constructor (readonly httpClient: HttpClient) {
    }

    async signup(input: Input): Promise<Output> {
        const output = await this.httpClient.post("http://localhost:3002/signup", input);
        return output;
    }
}

export class AccountGatewayFake implements AccountGateway {

    async signup(input: Input): Promise<Output> {
        return { 
            accountId: "72632748-83a6-4edb-b9c7-b1f0223530e6" 
        };
    }
}

type Input = {
    name: string,
    email: string,
    document: string,
    password: string
}

type Output = {
    accountId: string
}
