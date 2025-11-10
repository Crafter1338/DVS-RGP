import { Injectable, Inject } from '@nestjs/common';
import { AccountModelService } from './account.crud';

@Injectable()
export class AccountService {
	constructor(
		@Inject(AccountModelService)
		public readonly accountModelService: InstanceType<
			typeof AccountModelService
		>,
	) {}
}
