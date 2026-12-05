// lib/pdf/questionnaire.ts
// Project Requirements PDF for a DezignLoop questionnaire lead, generated
// with pdfkit (same approach as TechCore Studio). Used by the admin panel
// "Project PDF" action — POST /api/admin/leads/pdf.
//
// The data shape is deliberately loose: popup_leads rows (name, email,
// phone, service, budget, time_preference) and file-storage questionnaire
// submissions (which also carry business + notes) both map into it.
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';

export type ProjectPdfData = {
  id?: number | string;
  created_at?: string;
  name?: string;
  email?: string;
  phone?: string;
  business?: string;
  service?: string;
  budget?: string;
  time_preference?: string;
  notes?: string;
  source?: string;
};

const LOGO_PATH = path.join(process.cwd(), 'public', 'assets', 'logob.png');

export async function generateProjectPdf(
  data: ProjectPdfData
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument({
        size: 'A4',
        margin: 50,
        info: {
          Title: `Website Project Requirements - ${data.name || 'Client'}`,
          Author: 'DezignLoop',
          Subject: 'Website Project Requirements',
        },
      });

      const chunks: Buffer[] = [];
      doc.on('data', (chunk) => {
        chunks.push(Buffer.from(chunk));
      });
      doc.on('end', () => {
        resolve(Buffer.concat(chunks));
      });
      doc.on('error', reject);

      const blue = '#1C9FF0';
      const dark = '#111827';
      const gray = '#6B7280';
      const lightGray = '#F3F4F6';
      const borderGray = '#E5E7EB';
      const green = '#059669';

      // Header / logo
      if (fs.existsSync(LOGO_PATH)) {
        try {
          doc.image(LOGO_PATH, 50, 42, { fit: [150, 55], valign: 'center' });
        } catch (logoError) {
          console.error('Could not load DezignLoop logo:', logoError);
          doc
            .fillColor(dark)
            .font('Helvetica-Bold')
            .fontSize(20)
            .text('DEZIGNLOOP', 50, 55);
        }
      } else {
        doc
          .fillColor(dark)
          .font('Helvetica-Bold')
          .fontSize(20)
          .text('DEZIGNLOOP', 50, 55);
      }

      doc
        .fillColor(gray)
        .font('Helvetica')
        .fontSize(8)
        .text('WEBSITE PROJECT REQUIREMENTS', 350, 55, {
          width: 195,
          align: 'right',
        });

      doc
        .fillColor(dark)
        .font('Helvetica-Bold')
        .fontSize(18)
        .text('Website Project Requirements', 50, 125);

      doc
        .fillColor(gray)
        .font('Helvetica')
        .fontSize(9)
        .text('Client questionnaire and project requirements', 50, 150);

      // Project summary card
      const summaryY = 180;
      doc
        .roundedRect(50, summaryY, doc.page.width - 100, 82, 8)
        .fillColor(lightGray)
        .fill();

      doc
        .fillColor(dark)
        .font('Helvetica-Bold')
        .fontSize(11)
        .text(data.business || data.name || 'Website Project', 65, summaryY + 14);

      doc.fillColor(gray).font('Helvetica').fontSize(8).text('CLIENT', 65, summaryY + 38);
      doc
        .fillColor(dark)
        .font('Helvetica')
        .fontSize(9)
        .text(data.name || 'Not provided', 65, summaryY + 51);

      doc.fillColor(gray).fontSize(8).text('LEAD ID', 300, summaryY + 38);
      doc
        .fillColor(dark)
        .fontSize(9)
        .text(String(data.id ?? 'N/A'), 300, summaryY + 51);

      doc.fillColor(gray).fontSize(8).text('SUBMITTED', 405, summaryY + 38);
      doc
        .fillColor(dark)
        .fontSize(9)
        .text(
          data.created_at
            ? new Date(data.created_at).toLocaleDateString()
            : new Date().toLocaleDateString(),
          405,
          summaryY + 51
        );

      doc.y = summaryY + 100;

      addSection(doc, 'Client Information', blue, borderGray);
      addField(doc, 'Client Name', data.name);
      addField(doc, 'Email', data.email);
      addField(doc, 'Phone', data.phone);

      addSection(doc, 'Business Information', blue, borderGray);
      addField(doc, 'Business Name', data.business);
      addField(doc, 'Source', data.source);

      addSection(doc, 'Service & Budget', blue, borderGray);
      addField(doc, 'Service Needed', data.service, true);
      addField(doc, 'Budget', data.budget);

      addSection(doc, 'Timeline', blue, borderGray);
      addField(doc, 'Preferred Time', data.time_preference);

      addSection(doc, 'Project Notes', blue, borderGray);
      addField(doc, 'Notes', data.notes, true);

      // Security notice
      if (doc.y > doc.page.height - 180) {
        doc.addPage();
      }
      doc.moveDown(1);
      const securityY = doc.y;
      doc
        .roundedRect(50, securityY, doc.page.width - 100, 65, 8)
        .fillColor('#FFF7ED')
        .fill();
      doc
        .fillColor('#9A3412')
        .font('Helvetica-Bold')
        .fontSize(10)
        .text('Security Notice', 65, securityY + 12);
      doc
        .fillColor('#7C2D12')
        .font('Helvetica')
        .fontSize(8)
        .text(
          'No passwords or sensitive credentials are included in this document.',
          65,
          securityY + 30,
          { width: doc.page.width - 130 }
        );

      // Client verification
      doc.moveDown(1.2);
      if (doc.y > doc.page.height - 230) {
        doc.addPage();
      }
      addSection(doc, 'Client Verification', green, borderGray);
      doc
        .fillColor(gray)
        .font('Helvetica')
        .fontSize(9)
        .text(
          'This document summarizes the information provided through the website questionnaire. Please review the requirements above and confirm that they accurately represent your project.',
          { width: doc.page.width - 100, lineGap: 3 }
        );

      doc.moveDown(1.2);
      const lineWidth = 210;
      doc
        .strokeColor('#9CA3AF')
        .lineWidth(0.7)
        .moveTo(50, doc.y)
        .lineTo(50 + lineWidth, doc.y)
        .stroke();
      doc.fillColor(gray).fontSize(8).text('Client Name', 50, doc.y + 6);
      doc.moveTo(310, doc.y - 1).lineTo(520, doc.y - 1).stroke();
      doc.fillColor(gray).fontSize(8).text('Date', 310, doc.y + 6);

      doc.moveDown(2.5);
      doc.moveTo(50, doc.y).lineTo(260, doc.y).stroke();
      doc.fillColor(gray).fontSize(8).text('Client Confirmation / Approval', 50, doc.y + 6);

      addFooter(doc);
      doc.end();
    } catch (error) {
      reject(error);
    }
  });
}

function addSection(
  doc: PDFKit.PDFDocument,
  title: string,
  color: string,
  borderColor: string
) {
  if (doc.y > doc.page.height - 130) {
    doc.addPage();
  }
  doc.moveDown(0.8);
  const sectionY = doc.y;
  doc.fillColor(color).roundedRect(50, sectionY, 4, 18, 2).fill();
  doc
    .fillColor('#111827')
    .font('Helvetica-Bold')
    .fontSize(12)
    .text(title, 64, sectionY + 2);
  doc
    .strokeColor(borderColor)
    .lineWidth(0.7)
    .moveTo(50, sectionY + 26)
    .lineTo(doc.page.width - 50, sectionY + 26)
    .stroke();
  doc.y = sectionY + 38;
}

function addField(
  doc: PDFKit.PDFDocument,
  label: string,
  value?: unknown,
  wide = false
) {
  const text =
    value === null || value === undefined || String(value).trim() === ''
      ? 'Not provided'
      : String(value);

  if (doc.y > doc.page.height - 110) {
    doc.addPage();
  }
  const startY = doc.y;
  doc
    .fillColor('#6B7280')
    .font('Helvetica-Bold')
    .fontSize(8)
    .text(label.toUpperCase(), 50, startY, { width: doc.page.width - 100 });
  doc
    .fillColor('#111827')
    .font('Helvetica')
    .fontSize(9)
    .text(text, 50, startY + 13, {
      width: wide ? doc.page.width - 100 : doc.page.width - 100,
      lineGap: 3,
    });
  doc.moveDown(0.65);
}

function addFooter(doc: PDFKit.PDFDocument) {
  const footerY = doc.page.height - 38;
  doc
    .strokeColor('#E5E7EB')
    .lineWidth(0.5)
    .moveTo(50, footerY - 8)
    .lineTo(doc.page.width - 50, footerY - 8)
    .stroke();
  doc
    .fillColor('#9CA3AF')
    .font('Helvetica')
    .fontSize(7.5)
    .text('DezignLoop • Website Project Requirements', 50, footerY, {
      width: 300,
    });
  doc.text('Confidential Project Document', 300, footerY, {
    width: 245,
    align: 'right',
  });
}
