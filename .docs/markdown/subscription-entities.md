## Subscription Entities

### Order
An order is a request to purchase a product (Subscription Plan in our case). An
order could be in one of the following states:
- `OrderStatus.created` - The order has been placed but the payment has not been made yet.
- `OrderStatus.completed` - The order has been paid for.
- `OrderStatus.cancelled` - The order has been cancelled before payment was made.
- `OrderStatus.failed` - The order has failed to be paid for.
- `OrderStatus.refunded` - The order has been refunded (cancelled after payment was made).
Firestore collection: `accounts/{accountId}/orders`

### Invoice
An invoice is a document that is sent to a Payment Gateway to request payment 
for an order. An invoice is created when an order is placed. An invoice manages
the payment status of an order. An invoice could be in one of the following 
states that match the payment states:
- `PaymentStatus.pending` - The invoice has been created but the payment has not been made yet.
- `PaymentStatus.paid` - The invoice has been paid for.
- `PaymentStatus.failed` - The invoice has failed to be paid for.
- `PaymentStatus.refunded` - The invoice has been refunded (cancelled after payment was made).
- `PaymentStatus.cancelled` - The invoice has been cancelled before payment was made.
Firestore collection: `invoices`

### CheckoutSession
A CheckoutSession is a document that helps to track the Order and Invoice status
on the end user's side. A CheckoutSession uses `Order.id` as the identifier.
Firestore collection: `accounts/{accountId}/checkout-sessions`

### PaymentTransaction
A PaymentTransaction is a record of a payment made for an invoice. It is created
when a payment is made for an invoice on the Payment Gateway. It could be in one
of the `PaymentStatus` states.
Firestore collection: `accounts/{accountId}/orders/{orderId}/transactions`

### PaymentStatusUpdate
A PaymentStatusUpdate is a record of a change in the payment status of an 
invoice. It is created when the payment status of an invoice changes on the 
Payment Gateway.
Firestore collection: `accounts/{accountId}/orders/{orderId}/transactions/{transactionId}/updates`

