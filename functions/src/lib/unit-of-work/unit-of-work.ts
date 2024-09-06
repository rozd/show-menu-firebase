export interface UnitOfWork<Transaction> {

  perform<T>(work: (transaction: Transaction) => Promise<T>): Promise<T>;

}
