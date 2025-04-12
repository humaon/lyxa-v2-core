import fs from 'fs';
import path from 'path';
import { pino, Logger } from 'pino';
import { Service } from 'typedi';

@Service()
export class LyxaLogger {
	private readonly _logger: Logger;
	private readonly logDirectory: string;

	constructor(identifier: string, mongoURI: string) {
		this.logDirectory = path.join(process.cwd(), 'logs');

		this.ensureLogDirectoryExists();

		const transports = pino.transport({
			targets: [
				{
					target: 'pino-pretty',
					options: {
						colorize: true,
					},
					level: 'info',
				},
				{
					target: 'pino/file',
					options: {
						destination: path.join(this.logDirectory, 'error.log'),
					},
					level: 'error',
				},
				{
					target: 'pino-mongodb',
					options: {
						uri: mongoURI,
						database: 'lyxa-logs',
						collection: identifier,
					},
					level: 'error',
				},
			],
		});

		this._logger = pino(
			{
				level: 'info',
			},
			transports
		);
	}

	private ensureLogDirectoryExists(): void {
		try {
			fs.mkdirSync(this.logDirectory, { recursive: true });
		} catch (error) {
			console.error('Failed to create log directory:', error);
		}
	}

	get logger(): Logger {
		return this._logger;
	}
}
