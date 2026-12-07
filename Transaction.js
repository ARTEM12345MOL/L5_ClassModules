export class Transaction {
  _amount;
  _description;
  _isCompleted;

  constructor(amount, description, isCompleted) {
    this.amount = amount;
    this.description = description;
    this.isCompleted = isCompleted;
  }

  get amount() {
    return this._amount;
  }
  set amount(value) {
    if (typeof value !== "number") {
      throw new Error("amount должен быть числом");
    }
    this._amount = value;
  }

  get description() {
    return this._description;
  }
  set description(value) {
    if (typeof value !== "string") {
      throw new Error("description должен быть строкой");
    }
    this._description = value;
  }

  get isCompleted() {
    return this._isCompleted;
  }
  set isCompleted(value) {
    if (typeof value !== "boolean") {
      throw new Error("isCompleted должен быть true или false");
    }
    this._isCompleted = value;
  }

  show() {
    console.log("Сумма:", this._amount);
    console.log("Описание:", this._description);
    console.log("Выполнена:", this._isCompleted);
  }

  delete() {
    for (const key of Object.keys(this)) {
      delete this[key];
    }
    Object.setPrototypeOf(this, null);
  }

  copy() {
    return this;
  }

  complete() {
    this.#complete();
  }

  #complete() {
    this._isCompleted = true;
  }

  static clone(transaction) {
    return new Transaction(
      transaction.amount,
      transaction.description,
      transaction.isCompleted
    );
  }
}
