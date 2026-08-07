// ===== FEE STATUS =====
const receiptModal = document.getElementById('receiptModal');
const closeReceiptModal = document.getElementById('closeReceiptModal');
const receiptDetails = document.getElementById('receiptDetails');
const printReceiptBtn = document.getElementById('printReceiptBtn');

// Open Receipt Modal
document.querySelectorAll('.view-receipt').forEach(btn => {
  btn.addEventListener('click', () => {
    const row = btn.closest('tr');
    const item = row.dataset.item;
    const amount = row.dataset.amount;
    const date = row.dataset.date;
    const status = row.dataset.status;

    receiptDetails.innerHTML = `
      <p><strong>Item:</strong> ${item}</p>
      <p><strong>Amount:</strong> ₦${amount}</p>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Status:</strong> ${status}</p>
      <hr>
      <p><strong>Student Name:</strong> Luke J R</p>
      <p><strong>Student ID:</strong> AMGCSS-2451</p>
    `;

    receiptModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

// Close modal
if (closeReceiptModal) {
  closeReceiptModal.addEventListener('click', () => {
    receiptModal.classList.remove('active');
    document.body.style.overflow = '';
  });
}

// Click outside modal
window.addEventListener('click', e => {
  if (e.target === receiptModal) {
    receiptModal.classList.remove('active');
    document.body.style.overflow = '';
  }
});

// Print Receipt
if (printReceiptBtn) {
  printReceiptBtn.addEventListener('click', () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <html>
        <head><title>Receipt</title></head>
        <body>${receiptDetails.innerHTML}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  });
}
