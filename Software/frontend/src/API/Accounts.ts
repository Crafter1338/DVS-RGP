import type { AxiosResponse } from "axios";
import type { FetchParams } from "./Client";
import api from "./Client";

export type Account = {
	username: string;
	password?: string;
	_id: string;
};

export type AccountDTFull = {
	username: string;
	password: string;
	_id: string;
};

export type AccountDTSt = {
	username: string;
	password: string;
	_id?: string;
};

export type AccountDTNonSt = {
	username?: string;
	password?: string;
	_id?: string;
};

export const APIIdentifier = "/accounts";

export async function Create(data: AccountDTSt): Promise<AxiosResponse> {
	const res = await api.post(`${APIIdentifier}`, data); // status: 201

	return res;
}
export async function Fetch(filter: AccountDTNonSt, params: FetchParams): Promise<Account[]> {
	let query: any = {};
	if (filter && Object.keys(filter).length > 0) {
		query.filter = JSON.stringify(filter);
	}

	if (params.skip !== undefined) query.skip = params.skip;
	if (params.limit !== undefined) query.limit = params.limit;
	if (params.sort !== undefined) query.sort = params.sort;

	const res = await api.get(`${APIIdentifier}`, { params: query }); // status: 302

	if (res.status == 302) {
		return res.data as Account[];
	}

	return [];
}
export async function Update(filter: AccountDTNonSt, update: AccountDTNonSt): Promise<AxiosResponse> {
	const res = await api.patch(`${APIIdentifier}`, { filter, update }); // status: 200

	return res;
}
export async function Replace(filter: AccountDTNonSt, replace: AccountDTFull): Promise<AxiosResponse> {
	const res = await api.put(`${APIIdentifier}`, { filter, replace }); // status: 200

	return res;
}
export async function Delete(filter: AccountDTNonSt): Promise<AxiosResponse> {
	let query: any = {};
	if (filter && Object.keys(filter).length > 0) {
		query.filter = JSON.stringify(filter);
	}

	const res = await api.delete(`${APIIdentifier}`, { params: query }); // status: 200

	return res;
}

export async function FetchOne(id: string): Promise<Account> {
	const res = await api.get(`${APIIdentifier}/${id}`);

	if (res.status == 302) {
		return res.data[0] as Account;
	}

	return {} as Account;
}
export async function UpdateOne(id: string, update: AccountDTNonSt): Promise<AxiosResponse> {
	const res = await api.patch(`${APIIdentifier}/${id}`, { update }); // status: 200

	return res;
}
export async function ReplaceOne(id: string, replace: AccountDTFull): Promise<AxiosResponse> {
	const res = await api.patch(`${APIIdentifier}/${id}`, { replace }); // status: 200

	return res;
}
export async function DeleteOne(id: string): Promise<AxiosResponse> {
	const res = await api.delete(`${APIIdentifier}/${id}`); // status: 200

	return res;
}
