import {
	Body,
	Controller,
	Delete,
	Get,
	HttpCode,
	HttpStatus,
	Inject,
	Injectable,
	Param,
	Patch,
	Post,
	Put,
	Req,
	Type,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import mongoose from 'mongoose';

export function createCrudService<
	TDocument extends mongoose.Document = mongoose.Document,
>(modelName: string) {
	@Injectable()
	class CrudService {
		constructor(
			@InjectModel(modelName)
			public readonly model: mongoose.Model<TDocument>,
		) {}

		async find(
			filter: mongoose.FilterQuery<TDocument> = {},
			options: any = {},
		): Promise<TDocument[]> {
			let query = this.model.find(filter);

			if (options.select) query = query.select(options.select);
			if (options.sort) query = query.sort(options.sort);
			if (typeof options.skip === 'number')
				query = query.skip(options.skip);
			if (typeof options.limit === 'number')
				query = query.limit(options.limit);
			if (options.populate) query = query.populate(options.populate);
			if (options.lean == true) query.lean();

			return query.exec();
		}

		async create(createData: Partial<TDocument> = {}): Promise<TDocument> {
			return this.model.create(createData);
		}

		async update(
			filter: mongoose.FilterQuery<TDocument> = {},
			updateData: mongoose.UpdateQuery<TDocument> = {},
		): Promise<{ matched: number; modified: number }> {
			const res = await this.model.updateMany(filter, updateData).exec();

			return {
				matched: res.matchedCount ?? 0,
				modified: res.modifiedCount ?? 0,
			};
		}

		async replace(
			filter: mongoose.FilterQuery<TDocument> = {},
			replaceData: mongoose.UpdateQuery<TDocument> = {},
		): Promise<{ matched: number; modified: number }> {
			const res = await this.model
				.replaceOne(
					filter,
					filter._id
						? { ...replaceData, _id: filter._id }
						: replaceData,
				)
				.exec();

			return {
				matched: res.matchedCount ?? 0,
				modified: res.modifiedCount ?? 0,
			};
		}

		async delete(
			filter: mongoose.FilterQuery<TDocument> = {},
		): Promise<{ deleted: number }> {
			const res = await this.model.deleteMany(filter).exec();

			return { deleted: res.deletedCount ?? 0 };
		}
	}

	return CrudService;
}

export function createCrudController<
	TDocument extends mongoose.Document = mongoose.Document,
>(ServiceClass: Type<any>, options: { path: string; maxFetchLimit: number }) {
	@Controller(options.path)
	class CrudController {
		constructor(
			@Inject(ServiceClass)
			public readonly service: InstanceType<typeof ServiceClass>,
		) {}

		@Get()
		@HttpCode(HttpStatus.FOUND)
		async find(@Body() body: any, @Req() req: any) {
			let filter: mongoose.FilterQuery<TDocument> = {};
			if (req.query.filter) {
				try {
					filter = JSON.parse(req.query.filter as string);
				} catch {}
			} else if (body?.filter) {
				filter = body.filter;
			}

			const opts: any = {};
			if (req.query.skip) opts.skip = Number(req.query.skip);
			if (req.query.limit) opts.limit = Number(req.query.limit);
			if (opts.limit)
				opts.limit = Math.min(opts.limit, options.maxFetchLimit);
			if (req.query.sort) opts.sort = req.query.sort;
			if (req.query.populate) opts.populate = req.query.populate;
			if (req.query.select) opts.select = req.query.select;
			if (req.query.lean) opts.lean = req.query.lean === 'true';

			return this.service.find(filter, opts);
		}

		@Post()
		@HttpCode(HttpStatus.CREATED)
		async create(@Body() body: Partial<TDocument>) {
			return this.service.create(body);
		}

		@Put()
		@HttpCode(HttpStatus.OK)
		async replace(
			@Body()
			body: {
				filter?: mongoose.FilterQuery<TDocument>;
				replace?: mongoose.UpdateQuery<TDocument>;
			},
		) {
			const filter: mongoose.FilterQuery<TDocument> = body.filter ?? {};
			const replaceData: mongoose.UpdateQuery<TDocument> =
				body.replace ?? body ?? {};

			return this.service.replace(filter, replaceData);
		}

		@Patch()
		@HttpCode(HttpStatus.OK)
		async update(
			@Body()
			body: {
				filter?: mongoose.FilterQuery<TDocument>;
				update?: mongoose.UpdateQuery<TDocument>;
			},
		) {
			const filter: mongoose.FilterQuery<TDocument> = body.filter ?? {};
			const updateData: mongoose.UpdateQuery<TDocument> =
				body.update ?? body ?? {};

			return this.service.update(filter, updateData);
		}

		@Delete()
		@HttpCode(HttpStatus.OK)
		async delete(@Req() req: any) {
			let filter: mongoose.FilterQuery<TDocument> = {};

			if (req.query.filter) {
				try {
					filter = JSON.parse(req.query.filter as string);
				} catch {}
			}

			return this.service.delete(filter);
		}

		@Get(':id')
		@HttpCode(HttpStatus.FOUND)
		async getById(@Param('id') id: string) {
			return this.service.find({ _id: id });
		}

		@Put(':id')
		@HttpCode(HttpStatus.OK)
		async putById(
			@Param('id') id: string,
			@Body() body: mongoose.UpdateQuery<TDocument>,
		) {
			return this.service.replace({ _id: id }, { ...body, _id: id });
		}

		@Patch(':id')
		@HttpCode(HttpStatus.OK)
		async patchById(
			@Param('id') id: string,
			@Body() body: mongoose.UpdateQuery<TDocument>,
		) {
			return this.service.update({ _id: id }, body);
		}

		@Delete(':id')
		@HttpCode(HttpStatus.OK)
		async deleteById(@Param('id') id: string) {
			return this.service.delete({ _id: id });
		}
	}
	return CrudController;
}
