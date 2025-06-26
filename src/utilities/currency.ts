import { getLibraries } from '..';

import { Setting } from '../libraries/mongo/models';
import { PaidCurrency } from './enum';

const DEFAULT_ROUNDING_FACTOR = 0.01;
const DEFAULT_EXCHANGE_RATE = 1;

export const getRoundingFactor = async (currency: PaidCurrency): Promise<number> => {
	const setting = (await getLibraries().getCachedSettingsService().getSettings()) as Setting;
	const currencySetting = setting.currencySetting;
	let roundingFactor: number | undefined;
	if (currencySetting) {
		switch (currency) {
			case PaidCurrency.BASE:
				roundingFactor = currencySetting.baseCurrency?.roundTo;
				break;
			case PaidCurrency.SECONDARY:
				roundingFactor = currencySetting.secondaryCurrency?.roundTo;
				break;
			default:
				roundingFactor = DEFAULT_ROUNDING_FACTOR;
				break;
		}
	}
	return roundingFactor || DEFAULT_ROUNDING_FACTOR;
};

export const getExchangeRate = async (): Promise<number> => {
	const settings = (await getLibraries().getCachedSettingsService().getSettings()) as Setting;
	const currencySetting = settings.currencySetting;
	return currencySetting?.exchangeRate || DEFAULT_EXCHANGE_RATE;
};

export const roundCurrency = async (
	amount: number,
	currency: PaidCurrency,
	roundingFactor?: number
): Promise<number> => {
	roundingFactor = roundingFactor ?? (await getRoundingFactor(currency));
	return Math.round(amount / roundingFactor) * roundingFactor;
};

export const convertToSecondary = async (
	amount: number,
	exchangeRate?: number,
	roundTo?: number
): Promise<number> => {
	exchangeRate = exchangeRate ?? (await getExchangeRate());
	return roundCurrency(amount * (await getExchangeRate()), PaidCurrency.SECONDARY, roundTo);
};
