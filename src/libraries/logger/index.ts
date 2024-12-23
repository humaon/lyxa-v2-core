import { pino, Logger } from "pino";
import {Service} from "typedi";

@Service()
export class LyxaLogger {
    private readonly _logger: Logger;

    constructor(identifier: string, mongoURI: string) {
        const transports = pino.transport({
            targets: [
                {
                    target: 'pino-pretty',
                    options: {
                        colorize: true
                    },
                    level: 'info'
                },
                {
                    target: 'pino/file',
                    options: {
                        destination: './logs/error.log'
                    },
                    level: 'error'
                },
                {
                    target: 'pino-mongodb',
                    options: {
                        uri: mongoURI,
                        database: 'lyxa-logs',
                        collection: identifier
                    },
                    level: 'error'
                }
            ]
        });

        this._logger = pino(
            {
                level: "info"
            },
            transports
        );
    }

    get logger(): Logger {
        return this._logger;
    }
}
