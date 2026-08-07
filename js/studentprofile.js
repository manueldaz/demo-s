// ====== VIEW ID CARD MODAL ======
const viewIDBtn = document.getElementById('viewIDBtn');
const idCardModal = document.getElementById('idCardModal');
const closeIDModal = document.getElementById('closeIDModal');

if (viewIDBtn && idCardModal && closeIDModal) {
  viewIDBtn.addEventListener('click', () => {
    idCardModal.style.display = 'flex';
  });
  closeIDModal.addEventListener('click', () => {
    idCardModal.style.display = 'none';
  });
  window.addEventListener('click', e => {
    if (e.target === idCardModal) idCardModal.style.display = 'none';
  });
}

// ====== PRINT & DOWNLOAD ID CARD ======
const printIDCard = document.getElementById('printIDCard');
const downloadIDCard = document.getElementById('downloadIDCard');
const idCard = document.getElementById('studentIDCard');

if (printIDCard) {
  printIDCard.addEventListener('click', () => {
    const newWindow = window.open('', '', 'width=400,height=600');
    newWindow.document.write(`
      <html>
        <head>
          <title>Student ID Card</title>
          <style>
            body { font-family: Poppins, sans-serif; padding:20px; text-align:center; }
            .id-card { border:1px solid #ccc; border-radius:12px; padding:15px; background:#fff; margin:auto; width:320px; }
            img { max-width:100%; }
          </style>
        </head>
        <body>${idCard.outerHTML}</body>
      </html>
    `);
    newWindow.document.close();
    newWindow.print();
  });
}

if (downloadIDCard) {
  downloadIDCard.addEventListener('click', () => {
    html2canvas(idCard).then(canvas => {
      const link = document.createElement('a');
      link.download = 'Student_ID_Card.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    });
  });
}
