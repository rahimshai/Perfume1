import jsPDF from 'jspdf';
import { Order } from '@/lib/features/orderSlice';
import { formatPrice, calculateGST } from './currency';

export const generateInvoicePDF = (order: Order): jsPDF => {
  const doc = new jsPDF();
  
  // Set font
  doc.setFont('helvetica');
  
  // Header
  doc.setFontSize(20);
  doc.setTextColor(40, 40, 40);
  doc.text('ATTAR ESSENCE', 105, 25, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setTextColor(100);
  doc.text('Luxury Perfumes & Attars', 105, 32, { align: 'center' });
  
  // Company details
  doc.setFontSize(10);
  doc.setTextColor(80);
  doc.text('GSTIN: 29ABCDE1234F1Z5', 20, 45);
  doc.text('Email: orders@attaressence.com', 20, 50);
  doc.text('Phone: +91 98765 43210', 20, 55);
  
  // Invoice title
  doc.setFontSize(16);
  doc.setTextColor(40, 40, 40);
  doc.text('TAX INVOICE', 150, 45);
  
  // Invoice details
  doc.setFontSize(10);
  doc.setTextColor(80);
  doc.text(`Invoice No: ${order.orderNumber}`, 150, 52);
  doc.text(`Date: ${new Date(order.createdAt).toLocaleDateString('en-IN')}`, 150, 57);
  doc.text(`Payment: ${order.paymentMethod.toUpperCase()}`, 150, 62);
  
  // Line separator
  doc.setDrawColor(200);
  doc.line(20, 70, 190, 70);
  
  // Billing details
  doc.setFontSize(12);
  doc.setTextColor(40, 40, 40);
  doc.text('Bill To:', 20, 80);
  
  doc.setFontSize(10);
  doc.setTextColor(80);
  const address = order.shippingAddress;
  doc.text(address.name, 20, 87);
  doc.text(address.street, 20, 92);
  doc.text(`${address.city}, ${address.state} - ${address.zipCode}`, 20, 97);
  doc.text(address.country, 20, 102);
  if (address.phone) {
    doc.text(`Phone: ${address.phone}`, 20, 107);
  }
  
  // Products table
  const startY = 120;
  
  // Table headers
  doc.setFillColor(245, 245, 245);
  doc.rect(20, startY, 170, 8, 'F');
  
  doc.setFontSize(10);
  doc.setTextColor(40, 40, 40);
  doc.text('Product', 22, startY + 5);
  doc.text('Qty', 120, startY + 5);
  doc.text('Price', 140, startY + 5);
  doc.text('Total', 170, startY + 5);
  
  // Table rows
  let currentY = startY + 12;
  doc.setTextColor(80);
  
  order.products.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    
    doc.text(item.name, 22, currentY);
    doc.text(item.quantity.toString(), 120, currentY);
    doc.text(formatPrice(item.price), 140, currentY);
    doc.text(formatPrice(itemTotal), 170, currentY);
    
    currentY += 7;
  });
  
  // Line separator
  doc.setDrawColor(200);
  doc.line(20, currentY + 5, 190, currentY + 5);
  
  // Totals
  currentY += 15;
  
  doc.setFontSize(10);
  doc.setTextColor(80);
  
  // Subtotal
  doc.text('Subtotal:', 140, currentY);
  doc.text(formatPrice(order.subtotal), 170, currentY);
  currentY += 7;
  
  // GST
  const gstAmount = calculateGST(order.subtotal);
  doc.text('GST (18%):', 140, currentY);
  doc.text(formatPrice(gstAmount), 170, currentY);
  currentY += 7;
  
  // Shipping
  if (order.shipping > 0) {
    doc.text('Shipping:', 140, currentY);
    doc.text(formatPrice(order.shipping), 170, currentY);
    currentY += 7;
  }
  
  // Discount
  if (order.discount > 0) {
    doc.text('Discount:', 140, currentY);
    doc.text(`-${formatPrice(order.discount)}`, 170, currentY);
    currentY += 7;
  }
  
  // Total
  doc.setFontSize(12);
  doc.setTextColor(40, 40, 40);
  doc.setFillColor(240, 240, 240);
  doc.rect(135, currentY + 2, 55, 8, 'F');
  
  doc.text('Total Amount:', 140, currentY + 7);
  doc.text(formatPrice(order.total), 170, currentY + 7);
  
  // Footer
  const footerY = 250;
  doc.setFontSize(8);
  doc.setTextColor(100);
  doc.text('Thank you for shopping with Attar Essence!', 105, footerY, { align: 'center' });
  doc.text('For any queries, contact us at support@attaressence.com', 105, footerY + 5, { align: 'center' });
  
  // Terms & Conditions
  doc.setFontSize(7);
  doc.setTextColor(120);
  doc.text('Terms & Conditions:', 20, footerY + 15);
  doc.text('1. All sales are final. No returns or exchanges.', 20, footerY + 20);
  doc.text('2. Delivery within 3-7 business days.', 20, footerY + 25);
  doc.text('3. For damaged products, contact within 24 hours of delivery.', 20, footerY + 30);
  
  return doc;
};

export const downloadInvoice = (order: Order): void => {
  const doc = generateInvoicePDF(order);
  doc.save(`Invoice-${order.orderNumber}.pdf`);
};

export const getInvoiceBlob = (order: Order): Blob => {
  const doc = generateInvoicePDF(order);
  return doc.output('blob');
};