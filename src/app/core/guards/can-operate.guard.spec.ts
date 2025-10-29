import { TestBed } from '@angular/core/testing';

import { CanOperateGuard } from './can-operate.guard';

describe('CanOperateGuard', () => {
  let guard: CanOperateGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(CanOperateGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
