import { UsersService } from './users.service';

type MockUserRepo = {
  create: jest.Mock;
  save: jest.Mock;
  find: jest.Mock;
  findOne: jest.Mock;
  delete: jest.Mock;
};

const createMockRepo = (): MockUserRepo => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  delete: jest.fn(),
});

describe('UsersService', () => {
  let service: UsersService;
  let repo: MockUserRepo;

  beforeEach(() => {
    repo = createMockRepo();
    // Directly instantiate the service with the mock repo
    service = new UsersService(repo as any);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('create() should save a user', async () => {
    const dto = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'secret123',
    };

    const userEntity = { id: 1, ...dto };

    repo.create.mockReturnValue(userEntity);
    repo.save.mockResolvedValue(userEntity);

    const result = await service.create(dto as any);

    expect(repo.create).toHaveBeenCalledWith(dto);
    expect(repo.save).toHaveBeenCalledWith(userEntity);
    expect(result).toEqual(userEntity);
  });

  it('findAll() should return array of users', async () => {
    const users = [{ id: 1 }, { id: 2 }];

    repo.find.mockResolvedValue(users);

    const result = await service.findAll();

    expect(repo.find).toHaveBeenCalled();
    expect(result).toEqual(users);
  });
});
