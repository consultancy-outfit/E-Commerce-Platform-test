import { InvariantViolationError } from '../errors/domain.error';
import { Money } from './money';

// Reference example of a Domain-layer unit test (FSD §8.2): pure, no mocks,
// no database, no HTTP.
describe('Money', () => {
  it('rejects negative amounts', () => {
    expect(() => Money.fromCents(-1)).toThrow(InvariantViolationError);
  });

  it('rejects fractional cents', () => {
    expect(() => Money.fromCents(10.5)).toThrow(InvariantViolationError);
  });

  it('adds amounts of the same currency', () => {
    const total = Money.fromCents(1999).add(Money.fromCents(500));
    expect(total.amountCents).toBe(2499);
  });

  it('refuses to mix currencies', () => {
    expect(() => Money.fromCents(100, 'USD').add(Money.fromCents(100, 'EUR'))).toThrow(
      InvariantViolationError,
    );
  });

  it('applies a percentage discount with half-up rounding', () => {
    expect(Money.fromCents(1999).percentageOff(10).amountCents).toBe(1799);
  });

  it('formats as a human-readable string', () => {
    expect(Money.fromCents(1999).toString()).toBe('19.99 USD');
  });
});
