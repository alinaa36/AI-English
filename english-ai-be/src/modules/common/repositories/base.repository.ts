export class BaseRepository<
  TDelegate extends {
    create: Function;
    findUnique: Function;
    findMany: Function;
    update: Function;
    delete: Function;
  },
  TModel,
  TCreateInput,
  TUpdateInput,
  TWhereUniqueInput,
  TWhereInput
> {
  constructor(protected readonly delegate: TDelegate) {}

  async create(data: TCreateInput): Promise<TModel> {
    return this.delegate.create({ data });
  }

  async findAll(where?: TWhereInput): Promise<TModel[]> {
    return this.delegate.findMany({ where });
  }

  async findOne(where: TWhereUniqueInput): Promise<TModel | null> {
    return this.delegate.findUnique({ where });
  }

  async update(where: TWhereUniqueInput, data: TUpdateInput): Promise<TModel> {
    return this.delegate.update({ where, data });
  }

  async delete(where: TWhereUniqueInput): Promise<TModel> {
    return this.delegate.delete({ where });
  }
}
