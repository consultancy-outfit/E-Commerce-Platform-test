import { InvariantViolationError } from '../errors/domain.error';

/**
 * Money value object — amounts are held as integer minor units (cents) so that
 * pricing arithmetic never suffers floating-point drift.
 *
 * Pure TypeScript: no NestJS, no Prisma (FSD §2.2).
 */
export class Money {
  private constructor(
    readonly amountCents: number,
    readonly currency: string,
  ) {
    Object.freeze(this);
  }

  static fromCents(amountCents: number, currency = 'USD'): Money {
    if (!Number.isInteger(amountCents)) {
      throw new InvariantViolationError('Money amount must be an integer number of cents');
    }
    if (amountCents < 0) {
      throw new InvariantViolationError('Money amount cannot be negative');
    }
    if (!/^[A-Z]{3}$/.test(currency)) {
      throw new InvariantViolationError(`Invalid currency code: ${currency}`);
    }
    return new Money(amountCents, currency);
  }

  static zero(currency = 'USD'): Money {
    return Money.fromCents(0, currency);
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return Money.fromCents(this.amountCents + other.amountCents, this.currency);
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    return Money.fromCents(this.amountCents - other.amountCents, this.currency);
  }

  multiply(factor: number): Money {
    if (factor < 0) {
      throw new InvariantViolationError('Cannot multiply money by a negative factor');
    }
    return Money.fromCents(Math.round(this.amountCents * factor), this.currency);
  }

  /** Applies a whole-percent discount, rounding half-up to the nearest cent. */
  percentageOff(percent: number): Money {
    if (percent < 0 || percent > 100) {
      throw new InvariantViolationError('Discount percentage must be between 0 and 100');
    }
    return this.subtract(this.multiply(percent / 100));
  }

  isGreaterThan(other: Money): boolean {
    this.assertSameCurrency(other);
    return this.amountCents > other.amountCents;
  }

  equals(other: Money): boolean {
    return this.amountCents === other.amountCents && this.currency === other.currency;
  }

  toString(): string {
    return `${(this.amountCents / 100).toFixed(2)} ${this.currency}`;
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new InvariantViolationError(
        `Currency mismatch: ${this.currency} vs ${other.currency}`,
      );
    }
  }
}
