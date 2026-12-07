import { BankTransfer } from "./BankTransfer.js";

const transfers = [
  new BankTransfer(1500, "Оплата интернета", true, false),
  new BankTransfer(25000, "Перевод за границу", false, true),
];

for (const transfer of transfers) {
  transfer.show();
  console.log("-----");
}
