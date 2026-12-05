// lib/pdf/nda.ts
// Branded Non-Disclosure Agreement PDF, generated with pdfkit — the same
// document design TechCore Studio uses, rebranded for DezignLoop. Used by
// POST /api/admin/nda/pdf (the admin panel "Create NDA" modal).
//
// The section text mirrors the defaults shown on the public signing page
// (app/nda/[token]) so the PDF and the page a client signs always agree.
import PDFDocument from 'pdfkit';

export type NdaPdfForm = {
  companyName: string;
  website: string;
  companyEmail: string;
  companyPhone: string;
  representative: string;
  representativeTitle: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  businessName: string;
  agreementTitle: string;
  effectiveDate: string;
  projectPurpose: string;
  term: string;
  governingLaw: string;
};

type PdfSection = {
  number: string;
  title: string;
  body: string;
};

const COLORS = {
  navy: '#071A33',
  navy2: '#0B2545',
  blue: '#1C9FF0',
  lightBlue: '#EAF6FE',
  text: '#182230',
  muted: '#657184',
  border: '#DCE4EE',
  white: '#FFFFFF',
  footer: '#7A8798',
  card: '#F7F9FC',
};

const PAGE = {
  width: 612,
  height: 792,
  left: 48,
  right: 48,
  top: 118,
  bottom: 58,
};

export async function generateNdaPdf(
  form: NdaPdfForm,
  logoBuffer: Buffer | null
): Promise<Buffer> {
  const companyName = form.companyName || 'DezignLoop';
  const website = form.website || 'https://www.dezignloop.com';
  const representative = form.representative || 'Authorized Representative';
  const representativeTitle =
    form.representativeTitle || 'Authorized Representative';
  const agreementTitle = form.agreementTitle || 'Non-Disclosure Agreement';
  const effectiveDate =
    form.effectiveDate ||
    new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  const term =
    form.term ||
    'This Agreement shall remain in effect for three (3) years from the Effective Date.';
  const governingLaw =
    form.governingLaw ||
    'This Agreement shall be governed by and construed in accordance with the laws of the United States and the applicable state jurisdiction. Any disputes arising under this Agreement shall be subject to the jurisdiction of the appropriate courts within such state.';
  const projectPurpose =
    form.projectPurpose ||
    'The Parties wish to explore a potential business relationship. During these discussions, either Party may disclose confidential or proprietary information. The purpose of this Agreement is to protect such information from unauthorized use or disclosure.';

  const doc = new PDFDocument({
    size: 'LETTER',
    margins: {
      top: PAGE.top,
      bottom: PAGE.bottom,
      left: PAGE.left,
      right: PAGE.right,
    },
    info: {
      Title: agreementTitle,
      Author: companyName,
      Subject: 'Non-Disclosure Agreement',
    },
  });

  const chunks: Buffer[] = [];
  doc.on('data', (chunk) => {
    chunks.push(chunk);
  });
  const pdfPromise = new Promise<Buffer>((resolve, reject) => {
    doc.on('end', () => {
      resolve(Buffer.concat(chunks));
    });
    doc.on('error', reject);
  });

  let pageNumber = 1;
  drawPageChrome(doc, companyName, website, pageNumber);
  doc.y = PAGE.top;
  doc.on('pageAdded', () => {
    pageNumber += 1;
    drawPageChrome(doc, companyName, website, pageNumber);
    doc.y = PAGE.top;
  });

  if (logoBuffer) {
    try {
      doc.image(logoBuffer, PAGE.left, PAGE.top - 8, {
        fit: [120, 42],
        valign: 'center',
      });
    } catch {
      // Ignore an invalid optional logo.
    }
  }

  doc
    .font('Helvetica-Bold')
    .fontSize(25)
    .fillColor(COLORS.navy)
    .text(agreementTitle.toUpperCase(), PAGE.left, doc.y + 5, {
      width: PAGE.width - PAGE.left - PAGE.right,
    });
  doc.y += 5;
  doc
    .font('Helvetica')
    .fontSize(8.5)
    .fillColor(COLORS.muted)
    .text('CONFIDENTIAL BUSINESS INFORMATION', PAGE.left, doc.y + 6);
  doc.y += 25;

  drawInfoCard(doc, 'Agreement Information', [
    ['Company', companyName],
    ['Effective Date', effectiveDate],
    ['Representative', representative],
    ['Title', representativeTitle],
    ['Website', website],
    ['Email', form.companyEmail],
  ]);

  drawInfoCard(doc, 'Client Information', [
    ['Client Name', form.clientName],
    ['Client Email', form.clientEmail],
    ['Business Name', form.businessName],
    ['Client Phone', form.clientPhone],
  ]);

  drawSection(doc, {
    number: '01',
    title: 'Parties',
    body: `This Non-Disclosure Agreement ("Agreement") is entered into between ${companyName} ("Company") and ${form.clientName} ("Client").`,
  });

  drawSection(doc, {
    number: '02',
    title: 'Purpose',
    body: projectPurpose,
  });

  drawSection(doc, {
    number: '03',
    title: 'Definition of Confidential Information',
    body: 'Confidential Information includes, but is not limited to, business plans, project concepts, software architecture, source code, technical documentation, UI/UX designs, wireframes, Figma designs, prototypes, user flows, product roadmaps, financial information, customer information, login credentials, APIs, trade secrets, marketing strategies, and any other information disclosed in written, electronic, verbal, or any other form that is identified as confidential or would reasonably be considered confidential.',
  });

  drawSection(doc, {
    number: '04',
    title: 'Confidentiality Obligations',
    body: 'Each Party agrees to maintain the confidentiality of all Confidential Information, use Confidential Information solely for evaluating and discussing the proposed project, not disclose Confidential Information to any third party without prior written consent, and take reasonable measures to protect Confidential Information from unauthorized access, use, or disclosure.',
  });

  drawSection(doc, {
    number: '05',
    title: 'Exclusions',
    body: 'This Agreement shall not apply to information that is or becomes publicly available through no breach of this Agreement; was lawfully known by the receiving Party before disclosure; is independently developed without reference to the Confidential Information; is lawfully obtained from a third party without confidentiality restrictions; or must be disclosed pursuant to applicable law or a valid court order.',
  });

  drawSection(doc, {
    number: '06',
    title: 'Ownership',
    body: 'All Confidential Information shall remain the sole property of the disclosing Party. Nothing contained in this Agreement shall be interpreted as granting any license, ownership rights, or intellectual property rights to the receiving Party.',
  });

  drawSection(doc, {
    number: '07',
    title: 'Term',
    body: term,
  });

  drawSection(doc, {
    number: '08',
    title: 'Return or Destruction',
    body: 'Upon written request of the disclosing Party, the receiving Party shall promptly return or securely destroy all Confidential Information, including copies, summaries, notes, and electronic records, and certify such destruction if requested.',
  });

  drawSection(doc, {
    number: '09',
    title: 'Remedies',
    body: 'Any unauthorized use or disclosure of Confidential Information shall constitute a breach of this Agreement. The disclosing Party shall be entitled to seek all remedies available under applicable law, including injunctive relief and monetary damages, where appropriate.',
  });

  drawSection(doc, {
    number: '10',
    title: 'Governing Law',
    body: governingLaw,
  });

  drawSignatures(doc, companyName, representative, representativeTitle, form.clientName);

  doc.end();
  return pdfPromise;
}

function drawPageChrome(
  doc: PDFKit.PDFDocument,
  companyName: string,
  website: string,
  pageNumber: number
) {
  const pageWidth = PAGE.width;
  const pageHeight = PAGE.height;

  doc.save().rect(0, 0, pageWidth, pageHeight).fill(COLORS.white).restore();

  doc
    .save()
    .opacity(0.055)
    .fillColor(COLORS.navy)
    .font('Helvetica-Bold')
    .fontSize(48)
    .text(companyName.toUpperCase(), 0, 355, {
      width: pageWidth,
      align: 'center',
    })
    .fontSize(28)
    .text('CONFIDENTIAL', 0, 410, { width: pageWidth, align: 'center' })
    .restore();

  doc.save().rect(0, 0, pageWidth, 91).fill(COLORS.navy).restore();

  doc
    .save()
    .moveTo(pageWidth - 105, 91)
    .lineTo(pageWidth, 30)
    .lineTo(pageWidth, 91)
    .closePath()
    .fill(COLORS.blue)
    .restore();

  doc
    .save()
    .moveTo(pageWidth - 65, 91)
    .lineTo(pageWidth, 50)
    .lineTo(pageWidth, 91)
    .closePath()
    .fill('#42A5FF')
    .restore();

  doc
    .font('Helvetica-Bold')
    .fontSize(18)
    .fillColor(COLORS.white)
    .text(companyName.toUpperCase(), PAGE.left, 24, { width: 260 });

  doc
    .font('Helvetica')
    .fontSize(8)
    .fillColor('#C9D6E5')
    .text('CONFIDENTIAL BUSINESS DOCUMENT', PAGE.left, 50);

  if (website) {
    doc
      .font('Helvetica')
      .fontSize(8.5)
      .fillColor('#D9E4F1')
      .text(website, pageWidth - 220, 31, { width: 150, align: 'right' });
  }

  const footerY = pageHeight - PAGE.bottom - 10;
  doc
    .save()
    .moveTo(PAGE.left, footerY - 10)
    .lineTo(pageWidth - PAGE.right, footerY - 10)
    .lineWidth(0.7)
    .strokeColor(COLORS.border)
    .stroke()
    .restore();

  doc
    .font('Helvetica-Bold')
    .fontSize(7.5)
    .fillColor(COLORS.navy)
    .text(companyName.toUpperCase(), PAGE.left, footerY);

  doc
    .font('Helvetica')
    .fontSize(7.5)
    .fillColor(COLORS.footer)
    .text('CONFIDENTIAL', pageWidth / 2 - 45, footerY, {
      width: 90,
      align: 'center',
    });

  doc
    .font('Helvetica')
    .fontSize(7.5)
    .fillColor(COLORS.footer)
    .text(String(pageNumber).padStart(2, '0'), pageWidth - PAGE.right - 35, footerY, {
      width: 35,
      align: 'right',
    });
}

function drawSection(doc: PDFKit.PDFDocument, section: PdfSection) {
  const contentWidth = PAGE.width - PAGE.left - PAGE.right;
  const headingHeight = 30;

  doc.font('Helvetica').fontSize(10);
  const bodyHeight = doc.heightOfString(section.body, {
    width: contentWidth - 8,
    lineGap: 4,
  });
  const requiredHeight = headingHeight + bodyHeight + 25;

  if (doc.y + requiredHeight > PAGE.height - PAGE.bottom) {
    doc.addPage();
  }

  const headingY = doc.y;
  doc.save().roundedRect(PAGE.left, headingY, 28, 28, 5).fill(COLORS.blue).restore();
  doc
    .font('Helvetica-Bold')
    .fontSize(10)
    .fillColor(COLORS.white)
    .text(section.number, PAGE.left, headingY + 8, { width: 28, align: 'center' });

  doc
    .font('Helvetica-Bold')
    .fontSize(12)
    .fillColor(COLORS.navy)
    .text(section.title.toUpperCase(), PAGE.left + 40, headingY + 7);

  const titleWidth = doc.widthOfString(section.title.toUpperCase());
  doc
    .moveTo(PAGE.left + 40 + titleWidth + 14, headingY + 14)
    .lineTo(PAGE.width - PAGE.right, headingY + 14)
    .lineWidth(0.8)
    .strokeColor('#A8CFFF')
    .stroke();

  doc.y = headingY + 40;
  doc
    .font('Helvetica')
    .fontSize(10)
    .fillColor(COLORS.text)
    .text(section.body, { width: contentWidth, lineGap: 4, align: 'left' });
  doc.y += 19;
}

function drawInfoCard(
  doc: PDFKit.PDFDocument,
  title: string,
  items: Array<[string, string]>
) {
  const x = PAGE.left;
  const width = PAGE.width - PAGE.left - PAGE.right;
  const rows = Math.ceil(items.length / 2);
  const rowHeight = 47;
  const headerHeight = 30;
  const height = headerHeight + rows * rowHeight;

  if (doc.y + height > PAGE.height - PAGE.bottom) {
    doc.addPage();
  }

  const y = doc.y;
  doc.save().roundedRect(x, y, width, height, 6).fill(COLORS.card).restore();
  doc
    .roundedRect(x, y, width, height, 6)
    .lineWidth(0.7)
    .strokeColor(COLORS.border)
    .stroke();

  doc.save().roundedRect(x, y, width, headerHeight, 6).fill(COLORS.lightBlue).restore();
  doc
    .font('Helvetica-Bold')
    .fontSize(9)
    .fillColor(COLORS.navy)
    .text(title.toUpperCase(), x + 12, y + 10);

  items.forEach(([label, value], index) => {
    const column = index % 2;
    const row = Math.floor(index / 2);
    const cellX = x + column * (width / 2) + 12;
    const cellY = y + headerHeight + row * rowHeight + 9;
    doc
      .font('Helvetica-Bold')
      .fontSize(7)
      .fillColor(COLORS.muted)
      .text(label.toUpperCase(), cellX, cellY);
    doc
      .font('Helvetica')
      .fontSize(9)
      .fillColor(COLORS.text)
      .text(value || 'Not provided', cellX, cellY + 13, {
        width: width / 2 - 25,
        ellipsis: true,
      });
  });

  doc.y = y + height + 22;
}

function drawSignatures(
  doc: PDFKit.PDFDocument,
  companyName: string,
  representative: string,
  representativeTitle: string,
  clientName: string
) {
  const available = PAGE.height - PAGE.bottom - doc.y;
  if (available < 245) {
    doc.addPage();
  }
  const y = doc.y;

  doc.font('Helvetica-Bold').fontSize(12).fillColor(COLORS.navy).text('SIGNATURES', PAGE.left, y);
  doc
    .font('Helvetica')
    .fontSize(9.5)
    .fillColor(COLORS.text)
    .text(
      'By signing below, the parties acknowledge that they have read, understood, and agree to be bound by the terms and conditions of this Non-Disclosure Agreement.',
      PAGE.left,
      y + 25,
      { width: PAGE.width - PAGE.left - PAGE.right, lineGap: 4 }
    );

  const cardY = y + 82;
  const gap = 16;
  const cardWidth = (PAGE.width - PAGE.left - PAGE.right - gap) / 2;
  const cardHeight = 155;

  doc
    .roundedRect(PAGE.left, cardY, cardWidth, cardHeight, 6)
    .fillAndStroke('#F7F9FC', COLORS.border);
  doc
    .roundedRect(PAGE.left + cardWidth + gap, cardY, cardWidth, cardHeight, 6)
    .fillAndStroke('#F7F9FC', COLORS.border);

  doc
    .font('Helvetica-Bold')
    .fontSize(9)
    .fillColor(COLORS.navy)
    .text(companyName.toUpperCase(), PAGE.left + 12, cardY + 12, {
      width: cardWidth - 24,
    });
  doc
    .font('Helvetica-Bold')
    .fontSize(9)
    .fillColor(COLORS.navy)
    .text('CLIENT', PAGE.left + cardWidth + gap + 12, cardY + 12);

  const lineY = cardY + 85;
  doc
    .moveTo(PAGE.left + 12, lineY)
    .lineTo(PAGE.left + cardWidth - 12, lineY)
    .strokeColor('#8794A6')
    .stroke();
  doc
    .moveTo(PAGE.left + cardWidth + gap + 12, lineY)
    .lineTo(PAGE.left + cardWidth * 2 + gap - 12, lineY)
    .strokeColor('#8794A6')
    .stroke();

  doc
    .font('Helvetica-Bold')
    .fontSize(9)
    .fillColor(COLORS.text)
    .text(representative, PAGE.left + 12, lineY + 10);
  doc
    .font('Helvetica')
    .fontSize(8)
    .fillColor(COLORS.muted)
    .text(representativeTitle, PAGE.left + 12, lineY + 25);

  doc
    .font('Helvetica-Bold')
    .fontSize(9)
    .fillColor(COLORS.text)
    .text(clientName, PAGE.left + cardWidth + gap + 12, lineY + 10);
  doc
    .font('Helvetica')
    .fontSize(8)
    .fillColor(COLORS.muted)
    .text('Authorized Signature', PAGE.left + cardWidth + gap + 12, lineY + 25);

  doc
    .font('Helvetica')
    .fontSize(8)
    .fillColor(COLORS.muted)
    .text('Date: __________________________', PAGE.left + 12, cardY + 128);
  doc.text(
    'Date: __________________________',
    PAGE.left + cardWidth + gap + 12,
    cardY + 128
  );

  doc.y = cardY + cardHeight + 10;
}
