import { TestBed } from '@angular/core/testing';

import { AuthnologinService } from './authnologin.service';

describe('AuthnologinService', () => {
  let service: AuthnologinService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthnologinService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
