// Currency formatting utilities for Indian Rupees

export const formatCurrency = (amount: number, currency: string = 'INR'): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatPrice = (price: number): string => {
  return formatCurrency(price, 'INR');
};

export const calculateGST = (amount: number, gstRate: number = 18): number => {
  return Math.round((amount * gstRate) / 100);
};

export const calculateTotal = (subtotal: number, gst?: number, shipping?: number, discount?: number): number => {
  const gstAmount = gst || calculateGST(subtotal);
  const shippingAmount = shipping || 0;
  const discountAmount = discount || 0;
  
  return subtotal + gstAmount + shippingAmount - discountAmount;
};

export const convertToINR = (amount: number, exchangeRate: number = 83): number => {
  // Default exchange rate for USD to INR (approximate)
  return Math.round(amount * exchangeRate);
};

// Convert all existing USD prices to INR
export const convertPriceToINR = (usdPrice: number): number => {
  return convertToINR(usdPrice);
};