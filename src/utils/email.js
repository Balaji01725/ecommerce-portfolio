import emailjs from '@emailjs/browser';

// ─────────────────────────────────────────────────────────────────
// STEP 1: Go to https://www.emailjs.com and log in
// STEP 2: Replace the 3 values below with YOUR actual keys
// ─────────────────────────────────────────────────────────────────

const SERVICE_ID  = 'service_weodfta';   // Email Services → your service → Service ID
const TEMPLATE_ID = 'template_f9xlc1i'; // Email Templates → your template → Template ID  
const PUBLIC_KEY  = 'caRbGqAMi0RKKybOK';  // Account → General → Public Key

// ─────────────────────────────────────────────────────────────────

export const sendOrderEmail = async (customerInfo, cartItems, total, orderNumber) => {

  console.log('[EmailJS] Using SERVICE_ID :', SERVICE_ID);
  console.log('[EmailJS] Using TEMPLATE_ID:', TEMPLATE_ID);
  console.log('[EmailJS] Using PUBLIC_KEY :', PUBLIC_KEY);

  const itemsText = cartItems
    .map(item => `${item.name} x${item.quantity} - Rs.${(item.price * item.quantity).toLocaleString('en-IN')}`)
    .join('\n');

  const templateParams = {
    order_number:     orderNumber,
    customer_name:    customerInfo.name,
    customer_email:   customerInfo.email,
    customer_phone:   customerInfo.phone,
    customer_address: customerInfo.address,
    order_items:      itemsText,
    order_total:      `Rs.${total.toLocaleString('en-IN')}`,
  };

  console.log('[EmailJS] Sending params:', templateParams);

  try {
    const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
    console.log('[EmailJS] ✅ SUCCESS — Status:', response.status, response.text);
    return { success: true, response };
  } catch (error) {
    console.error('[EmailJS] ❌ FAILED:', error?.text || error?.message || error);
    return { success: false, error };
  }
};
