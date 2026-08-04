/**
 * Base class for all domain rule violations.
 *
 * Domain code throws these instead of HTTP exceptions — the Presentation layer is
 * responsible for mapping them to status codes, so the Domain layer stays free of
 * framework dependencies (FSD §5, "Architecture Integrity").
 */
export abstract class DomainError extends Error {
  abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class InvariantViolationError extends DomainError {
  readonly code = 'INVARIANT_VIOLATION';
}
