// WhatsApp order utility

export const sendWhatsAppOrder = (customerInfo, cartItems, total) => {
  const itemsList = cartItems
    .map(item => `  • ${item.name} x${item.quantity} — ₹${(item.price * item.quantity).toLocaleString('en-IN')}`)
    .join('\n');

  const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;

  const message = `🛍️ *New Order — BM Store*
━━━━━━━━━━━━━━━━━━
📋 *Order #${orderNumber}*

👤 *Customer Details*
Name: ${customerInfo.name}
Email: ${customerInfo.email}
Phone: ${customerInfo.phone}
Address: ${customerInfo.address}

🛒 *Items Ordered*
${itemsList}

━━━━━━━━━━━━━━━━━━
💰 *Total: ₹${total.toLocaleString('en-IN')}*

Please confirm the order at your earliest convenience.`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/919361085876?text=${encodedMessage}`;

  window.open(whatsappURL, '_blank');
  return orderNumber;
};
