import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from './auth.service';
import { UsersService } from '../users/users.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';

describe('AuthService', () => {
  let authService: AuthService;
  let usersService: Partial<Record<keyof UsersService, jest.Mock>>;
  let jwtService: Partial<Record<keyof JwtService, jest.Mock>>;

  beforeEach(async () => {
    usersService = {
      findByEmail: jest.fn(),
      create: jest.fn(),
    };

    jwtService = {
      signAsync: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: UsersService, useValue: usersService },
        { provide: JwtService, useValue: jwtService },
      ],
    }).compile();

    authService = module.get<AuthService>(AuthService);
  });

  it('should be defined', () => {
    expect(authService).toBeDefined();
  });

  it('login() should return access_token for valid credentials', async () => {
    const user = {
      id: 1,
      email: 'test@example.com',
      password: await bcrypt.hash('secret123', 10),
    };

    (usersService.findByEmail as jest.Mock).mockResolvedValue(user);
    (jwtService.signAsync as jest.Mock).mockResolvedValue('fake-jwt-token');

    const result = await authService.login({
      email: 'test@example.com',
      password: 'secret123',
    } as any);

    expect(usersService.findByEmail).toHaveBeenCalledWith('test@example.com');
    expect(jwtService.signAsync).toHaveBeenCalledWith({
      sub: user.id,
      email: user.email,
    });
    expect(result).toEqual({ access_token: 'fake-jwt-token' });
  });
});
