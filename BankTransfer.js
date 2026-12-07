import { Transaction } from "./Transaction.js";

export class BankTransfer extends Transaction {
  _isInternational;

  constructor(amount, description, isCompleted, isInternational) {
    super(amount, description, isCompleted);
    this.isInternational = isInternational;
  }

  get isInternational() {
    return this._isInternational;
  }
  set isInternational(value) {
    if (typeof value !== "boolean") {
      throw new Error("isInternational должен быть true или false");
    }
    this._isInternational = value;
  }

  show() {
    super.show();
    console.log("Международный:", this._isInternational);
  }

  static clone(transfer) {
    return new BankTransfer(
      transfer.amount,
      transfer.description,
      transfer.isCompleted,
      transfer.isInternational
    );
  }

}
