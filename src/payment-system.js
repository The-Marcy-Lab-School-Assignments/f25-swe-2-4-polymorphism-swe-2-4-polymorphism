/* eslint-disable max-classes-per-file */

class Payment {
  constructor(amount, recipient) {
    this.amount = amount
    this.recipient = recipient
    this.status = "pending"
  }
  process() {
    this.status = "completed"
    return `Payment of $${this.amount} to ${this.recipient} completed`
  }

  getDetails() {
    return `$${this.amount} to ${this.recipient} - Status: ${this.status}`
  }
}

class CreditCardPayment extends Payment {
  constructor(amount, recipient, cardNumber) {
    super(amount, recipient)
    this.cardNumber = cardNumber
  }
  process() {
    super.process()
    const lastDigit = this.cardNumber.slice(15)
    return `Payment of $${this.amount} to ${this.recipient} ${this.status} via Credit Card ****${lastDigit}`
  }
  getDetails() {
    super.getDetails()
    const lastDigit = this.cardNumber.slice(15)
    return `$${this.amount} to ${this.recipient} - Status: ${this.status} (Card: ****${lastDigit})`
  }
}

class PayPalPayment extends Payment {
  constructor(amount, recipient, email) {
    super(amount, recipient)
    this.email = email
  }
  process() {
    super.process()
    return `Payment of $${this.amount} to ${this.recipient} ${this.status} via PayPal (${this.email})`
  }
  getDetails() {
    super.getDetails()
    return `$${this.amount} to ${this.recipient} - Status: ${this.status} (PayPal: ${this.email})`
  }
}

const processPayments = (payments) => {
  let total = 0
  payments.forEach((item) => {
    console.log(item.getDetails());
    console.log(item.process());
    total += item.amount;
  });
  return total
};

module.exports = {
  Payment,
  CreditCardPayment,
  PayPalPayment,
  processPayments,
};
