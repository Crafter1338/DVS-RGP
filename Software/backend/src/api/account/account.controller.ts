import { Controller, Inject } from '@nestjs/common';
import { AccountService } from './account.service';

@Controller()
export class AccountController {
	constructor(
		@Inject(AccountService)
		public readonly accountService: InstanceType<typeof AccountService>,
	) {}
}
