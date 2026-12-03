export const BorrowStatus = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  BORROWED: 'BORROWED',
  RETURNED: 'RETURNED',
} as const;

export type BorrowStatus =
  (typeof BorrowStatus)[keyof typeof BorrowStatus];