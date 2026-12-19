import { ErrorRequestHandler } from "express"

export const errorHandler: ErrorRequestHandler = (error, _request, response, next) => {
    if (response.headersSent) return next(error)
    const forbidden = error instanceof Error && error.message === 'Origin is not allowed'
    response.status(forbidden ? 403 : 500).json({ error: forbidden ? 'Forbidden' : 'Internal server error' })
}