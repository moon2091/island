import { jsPDF } from 'jspdf';

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = String(text || '').split(' ');
  let line = '';
  let currY = y;
  for (let i = 0; i < words.length; i += 1) {
    const testLine = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, currY);
      line = words[i];
      currY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currY);
    currY += lineHeight;
  }
  return currY;
}

export function generateInvoiceId() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ICB-${y}${m}${d}-${rand}`;
}

/**
 * Generates and downloads a branded A4 PDF invoice (Bengali + English safe via Canvas -> jsPDF).
 */
export async function downloadBookingInvoicePdf({
  invoiceId,
  guestName,
  guestPhone,
  tourDate,
  packageTitle,
  packageDuration,
  packagePrice,
  guests,
  cottageCount = 0,
  cottagePricePerNight = 1000,
  notes = '',
}) {
  const width = 1240;
  const height = 1754;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Ensure web fonts are loaded
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore
    }
  }

  const pkgTotal = guests * packagePrice;
  const cottageTotal = cottageCount * cottagePricePerNight;
  const grandTotal = pkgTotal + cottageTotal;
  const advanceAmount = Math.min(grandTotal, guests * 2000);
  const balanceAmount = grandTotal - advanceAmount;
  const issueDate = new Date().toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

  // 1. Warm Parchment Background
  ctx.fillStyle = '#FAF5EC';
  ctx.fillRect(0, 0, width, height);

  // 2. Top Deep Olive Header Banner
  ctx.fillStyle = '#2D3522';
  ctx.fillRect(0, 0, width, 260);

  // Burnt terracotta accent strip
  ctx.fillStyle = '#B85C3E';
  ctx.fillRect(0, 260, width, 10);

  // 3D Brand Logo in Header
  const logoImg = await loadImage('/images/brand-logo-3d.png');
  if (logoImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(125, 130, 62, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();
    ctx.drawImage(logoImg, 63, 68, 124, 124);
    ctx.restore();
  }

  // Brand Title
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 44px "Playfair Display", Georgia, serif';
  ctx.fillText('Island Camping Bangladesh', 215, 118);

  ctx.fillStyle = '#E2A83B';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('CHAR HARE • SHONAR CHAR • CHAR MONTAZ ECO-TOURS', 215, 155);

  ctx.fillStyle = '#DFD0B8';
  ctx.font = '500 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('https://islandcampingbangladesh.com  |  WhatsApp: +8801713880032', 215, 192);

  // Right: INVOICE badge
  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 36px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('BOOKING INVOICE', width - 70, 110);

  ctx.fillStyle = '#E2A83B';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`#${invoiceId}`, width - 70, 148);

  ctx.fillStyle = '#DFD0B8';
  ctx.font = '500 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Issued: ${issueDate}`, width - 70, 182);
  ctx.textAlign = 'left';

  // 3. Guest & Trip Info Card
  let y = 320;
  drawRoundedRect(ctx, 70, y, width - 140, 220, 24);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#DFD0B8';
  ctx.stroke();

  // Left side: Billed To
  ctx.fillStyle = '#B85C3E';
  ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('GUEST DETAILS (অতিথির তথ্য)', 105, y + 48);

  ctx.fillStyle = '#1F2B22';
  ctx.font = '800 28px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(guestName || 'Guest', 105, y + 95);

  ctx.fillStyle = '#4A433D';
  ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Phone / WhatsApp: ${guestPhone || '-'}`, 105, y + 135);

  ctx.fillStyle = '#4E5438';
  ctx.font = '600 20px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Guests (অতিথি সংখ্যা): ${guests} জন`, 105, y + 175);

  // Right side: Trip Summary
  ctx.fillStyle = '#B85C3E';
  ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('TRIP DETAILS (ভ্রমণের তথ্য)', 670, y + 48);

  ctx.fillStyle = '#1F2B22';
  ctx.font = '700 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Tour Date: ${tourDate || '-'}`, 670, y + 95);

  ctx.fillStyle = '#4A433D';
  ctx.font = '600 21px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Duration: ${packageDuration || '২ দিন ১ রাত'}`, 670, y + 135);

  ctx.fillStyle = '#2D423A';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Status: Booking Request Received', 670, y + 175);

  // 4. Itemized Pricing Table
  y += 270;
  drawRoundedRect(ctx, 70, y, width - 140, 62, 16);
  ctx.fillStyle = '#2D3522';
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('DESCRIPTION (প্যাকেজ বিবরণ)', 105, y + 39);
  ctx.textAlign = 'center';
  ctx.fillText('QTY', 790, y + 39);
  ctx.fillText('RATE', 935, y + 39);
  ctx.textAlign = 'right';
  ctx.fillText('AMOUNT (BDT)', width - 105, y + 39);
  ctx.textAlign = 'left';

  // Row 1: Selected Package
  y += 78;
  drawRoundedRect(ctx, 70, y, width - 140, 118, 16);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#E5DAC8';
  ctx.stroke();

  ctx.fillStyle = '#1F2B22';
  ctx.font = '700 23px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
  ctx.fillText(packageTitle || 'Island Camping Package', 105, y + 46);

  ctx.fillStyle = '#6B625A';
  ctx.font = '500 18px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('দ্বীপে নামার পর সকল খাবার, ট্রলার, তাঁবু ও লোকাল গাইড অন্তর্ভুক্ত (লঞ্চে খাবার ছাড়া)', 105, y + 84);

  ctx.fillStyle = '#1F2B22';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${guests}`, 790, y + 66);
  ctx.fillText(`৳${packagePrice.toLocaleString()}`, 935, y + 66);
  ctx.textAlign = 'right';
  ctx.fillText(`৳${pkgTotal.toLocaleString()}`, width - 105, y + 66);
  ctx.textAlign = 'left';

  // Row 2: Wooden Cottage Add-on (if selected)
  if (cottageCount > 0) {
    y += 134;
    drawRoundedRect(ctx, 70, y, width - 140, 108, 16);
    ctx.fillStyle = '#FFF9F0';
    ctx.fill();
    ctx.strokeStyle = '#DFC2A7';
    ctx.stroke();

    ctx.fillStyle = '#7D3422';
    ctx.font = '700 23px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('কাঠের কটেজ (Wooden Cottage Add-On — 1 Night)', 105, y + 44);

    ctx.fillStyle = '#6B625A';
    ctx.font = '500 18px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    ctx.fillText('সর্বোচ্চ ৩ জন প্রতি কটেজ • প্যাকেজের বাইরে অতিরিক্ত চার্জ', 105, y + 80);

    ctx.fillStyle = '#7D3422';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${cottageCount}`, 790, y + 62);
    ctx.fillText(`৳${cottagePricePerNight.toLocaleString()}`, 935, y + 62);
    ctx.textAlign = 'right';
    ctx.fillText(`৳${cottageTotal.toLocaleString()}`, width - 105, y + 62);
    ctx.textAlign = 'left';
  }

  // 5. Grand Total Box
  y += cottageCount > 0 ? 136 : 146;
  drawRoundedRect(ctx, 640, y, width - 710, 128, 22);
  ctx.fillStyle = '#2D3522';
  ctx.fill();

  ctx.fillStyle = '#DFD0B8';
  ctx.font = '700 19px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('ESTIMATED GRAND TOTAL (মোট বিল)', 675, y + 46);

  ctx.fillStyle = '#E2A83B';
  ctx.font = '800 44px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`৳${grandTotal.toLocaleString()} BDT`, 675, y + 100);

  // Payment / Notes Box on the Left of Total
  drawRoundedRect(ctx, 70, y, 540, 128, 22);
  ctx.fillStyle = '#E7EFE5';
  ctx.fill();
  ctx.strokeStyle = '#C7D9C4';
  ctx.stroke();

  ctx.fillStyle = '#1F2B22';
  ctx.font = '800 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`TOKEN ADVANCE: ৳${advanceAmount.toLocaleString()}  |  BALANCE: ৳${balanceAmount.toLocaleString()}`, 100, y + 40);

  ctx.fillStyle = '#2D423A';
  ctx.font = '600 17px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
  wrapText(
    ctx,
    `bKash (Personal): 01719368178 — Aiub Khan (Ref: ${invoiceId})। ৳২,০০০/জন টোকেন মানি অ্যাডভান্স, বাকি টাকা চর মোন্তাজে পৌঁছে দেবেন।`,
    100,
    y + 72,
    480,
    24
  );

  // 6. Special Notes (if provided)
  y += 170;
  if (notes && notes.trim()) {
    drawRoundedRect(ctx, 70, y, width - 140, 100, 18);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#DFD0B8';
    ctx.stroke();

    ctx.fillStyle = '#B85C3E';
    ctx.font = '800 17px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('GUEST NOTES (বিশেষ অনুরোধ)', 105, y + 38);

    ctx.fillStyle = '#332C26';
    ctx.font = '500 19px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
    wrapText(ctx, notes.trim(), 105, y + 72, width - 210, 26);
    y += 128;
  }

  // 7. Important Travel Advisory Box
  drawRoundedRect(ctx, 70, y, width - 140, 180, 20);
  ctx.fillStyle = '#FFF8EE';
  ctx.fill();
  ctx.strokeStyle = '#DEC099';
  ctx.stroke();

  ctx.fillStyle = '#7D3422';
  ctx.font = '800 20px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('জরুরি নির্দেশনা (Important Travel Notes)', 105, y + 42);

  ctx.fillStyle = '#4A3628';
  ctx.font = '500 17px "Hind Siliguri", "Plus Jakarta Sans", sans-serif';
  ctx.fillText('• লঞ্চ কেবিন: সিঙ্গেল কেবিন ১ জন, ডাবল কেবিন ২ জন (WhatsApp-এ কনফার্ম করা হবে)। লঞ্চে খাবার প্যাকেজের অন্তর্ভুক্ত নয়।', 105, y + 78);
  ctx.fillText('• রিফান্ড ও ডেট পরিবর্তন: ৭ দিন আগে ১০০% রিফান্ড; ৭ দিনের মধ্যে ১ বার ফ্রি ডেট পরিবর্তন; আবহাওয়ায় রিফান্ড বা ফ্রি ডেট পরিবর্তন।', 105, y + 112);
  ctx.fillText('• দ্বীপে গ্রিড বিদ্যুৎ নেই (সৌর বিদ্যুৎ আছে)। পাওয়ার ব্যাংক, টর্চ, ব্যক্তিগত ওষুধ ও শীতের কাপড় সাথে রাখুন।', 105, y + 146);

  // 8. Footer Strip
  ctx.fillStyle = '#2D3522';
  ctx.fillRect(0, height - 110, width, 110);

  ctx.fillStyle = '#FAF5EC';
  ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('WhatsApp Booking: +8801713880032   |   Local Guide Aiub Khan: 01719368178', 70, height - 62);

  ctx.fillStyle = '#E2A83B';
  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Island Camping Bangladesh • Official Digital Booking Invoice', 70, height - 30);

  // Convert Canvas to PDF via jsPDF
  const imgData = canvas.toDataURL('image/jpeg', 0.92);
  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });
  pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
  pdf.save(`IslandCampingBD-Invoice-${invoiceId}.pdf`);
}
