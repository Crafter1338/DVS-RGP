import { MongooseModule } from '@nestjs/mongoose';
import { Module } from '@nestjs/common';

import { AccountSchema } from './account.schema';
import { AccountAPIController, AccountModelService } from './account.crud';

import { AccountController } from './account.controller';
import { AccountService } from './account.service';

@Module({
	imports: [
		MongooseModule.forFeature([{ name: 'Account', schema: AccountSchema }]),
	],
	controllers: [AccountAPIController, AccountController],
	providers: [
		{ useClass: AccountModelService, provide: AccountModelService },
		AccountService,
	],
	exports: [AccountModelService, AccountService],
})
export class AccountModule {}
