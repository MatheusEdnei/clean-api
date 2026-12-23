import { ServerError } from '../errors/'
import { HttpResponse } from "../protocols/http"

export const badRequest = (error: Error): HttpResponse => ({
        statusCode: 400,
        body: error,
})

export const serverError = (error: Error): HttpResponse => ({
        statusCode: 500,
        // eslint-disable-next-line @typescript-eslint/non-nullable-type-assertion-style, @typescript-eslint/no-unsafe-type-assertion
        body: new ServerError(error.stack as string),
})

export const ok = (data: any): HttpResponse => ({
        statusCode: 200,
        body: data,
})