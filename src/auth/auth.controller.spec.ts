import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

describe('AuthController', () => {
  let controller: AuthController;

  const mockAuthService = {
    register: vitest.fn(),
    login: vitest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: mockAuthService,
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
  });

  afterEach(() => {
    vitest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should register a user', async () => {
    const dto = {
      name: 'Peter',
      email: 'peter@example.com',
      password: 'SecurePass123',
    };

    mockAuthService.register.mockResolvedValue({
      message: 'Registration successful',
    });

    await expect(controller.register(dto)).resolves.toEqual({
      message: 'Registration successful',
    });

    expect(mockAuthService.register).toHaveBeenCalledWith(dto);
  });

  it('should login a user', async () => {
    const dto = {
      email: 'peter@example.com',
      password: 'SecurePass123',
    };

    mockAuthService.login.mockResolvedValue({
      message: 'Login successful',
      accessToken: 'test-token',
    });

    await expect(controller.login(dto)).resolves.toEqual({
      message: 'Login successful',
      accessToken: 'test-token',
    });

    expect(mockAuthService.login).toHaveBeenCalledWith(dto);
  });
});