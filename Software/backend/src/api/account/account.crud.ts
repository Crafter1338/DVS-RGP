import {
	createCrudController,
	createCrudService,
} from 'src/lib/crud-api.factory';

export const AccountModelService = createCrudService('Account');
export const AccountAPIController = createCrudController(AccountModelService, {
	path: 'api/accounts',
	maxFetchLimit: 500,
});
