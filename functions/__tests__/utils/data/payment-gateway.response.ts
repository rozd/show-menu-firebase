export const liqpaySubscriptionSuccessCallbackData = {"payment_id":2507277645,"action":"subscribe","status":"subscribed","version":3,"type":"buy","paytype":"card","public_key":"sandbox_i31690351206","acq_id":414963,"order_id":"invoice-0209c92d-a648-4571-8fd5-33a928eb66ba","liqpay_order_id":"1KO0N43W1724353128308652","description":"Order #order-d47d1c0e-a818-49b3-b987-b915e3e4634c","sender_first_name":"test","sender_last_name":"test","sender_card_mask2":"424242*42","sender_card_bank":"Test","sender_card_type":"visa","sender_card_country":804,"ip":"178.54.3.34","amount":100,"currency":"USD","sender_commission":0,"receiver_commission":1.5,"agent_commission":0,"amount_debit":4149.38,"amount_credit":4149.38,"commission_debit":0,"commission_credit":62.24,"currency_debit":"UAH","currency_credit":"UAH","sender_bonus":0,"amount_bonus":0,"mpi_eci":"7","is_3ds":false,"language":"uk","create_date":1724353128310,"end_date":1724353128445,"transaction_id":2507277645}

export function liqpaySubscriptionSuccessCallbackDataWith(
  orderId: string,
  transactionId: number,
) {
  return {
    ...liqpaySubscriptionSuccessCallbackData,
    order_id: orderId,
    transaction_id: transactionId,
  }
}
