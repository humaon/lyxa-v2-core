import { prop } from '@typegoose/typegoose';
import { Currency } from './currency.model';

export class CurrencySetting {
	@prop({ required: true, type: Currency })
	baseCurrency!: Currency;

	@prop({ type: Currency })
	secondaryCurrency?: Currency;

	@prop({ type: Boolean, default: false })
	isDualCurrencyEnabled?: boolean;

	@prop({ type: Number, default: 0 })
	exchangeRate?: number;
}
