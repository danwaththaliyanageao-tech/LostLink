import fs from 'fs';
import path from 'path';
import { jsPDF } from 'jspdf';
import {
  INITIAL_ITEMS,
  INITIAL_POTENTIAL_MATCHES,
  INITIAL_CONNECTIONS,
  INITIAL_VERIFIED_RETURNS,
} from '../src/data/mockData';

const W = 1440;
const H = 900;

function loadImageBase64(filename: string): string | null {
  try {
    const filePath = path.resolve(process.cwd(), 'src/assets/images', filename);
    const buf = fs.readFileSync(filePath);
    return 'data:image/jpeg;base64,' + buf.toString('base64');
  } catch {
    return null;
  }
}

const imgHero = loadImageBase64('hero_community_return_1790927487152.jpg');
const imgWallet = loadImageBase64('item_black_wallet_1790927504089.jpg');
const imgBackpack = loadImageBase64('item_blue_backpack_1790927516658.jpg');
const imgPhone = loadImageBase64('item_samsung_phone_1790927530278.jpg');
const imgKeys = loadImageBase64('item_keys_carabiner_1790927547113.jpg');

function getItemImage(imageUrl?: string): string | null {
  if (!imageUrl) return null;
  if (imageUrl.includes('wallet')) return imgWallet;
  if (imageUrl.includes('backpack')) return imgBackpack;
  if (imageUrl.includes('phone')) return imgPhone;
  if (imageUrl.includes('keys')) return imgKeys;
  return imgWallet;
}

function drawNavbar(
  doc: jsPDF,
  activeNav: 'home' | 'search' | 'report' | 'my-reports' | 'connections' | 'safety',
  demoUser: 'A' | 'B' = 'A'
) {
  // Base canvas
  doc.setFillColor(2, 6, 23); // #020617
  doc.rect(0, 0, W, H, 'F');

  // Top Demo Banner
  doc.setFillColor(15, 23, 42); // #0f172a
  doc.rect(0, 0, W, 34, 'F');

  // LOSTLINK DEMO pill
  doc.setFillColor(69, 26, 3);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(24, 7, 108, 20, 4, 4, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(252, 211, 77);
  doc.text('LOSTLINK DEMO', 32, 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  doc.text('University prototype · Two-Sided Platform Simulation', 142, 20);

  // Language Selector (EN | SI | TA)
  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(860, 6, 120, 22, 5, 5, 'FD');
  doc.setFillColor(37, 99, 235);
  doc.roundedRect(863, 8, 32, 18, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text('EN', 873, 20);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(203, 213, 225);
  doc.text('SI  |  TA', 905, 20);

  // Demo User Switcher
  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(71, 85, 105);
  doc.roundedRect(990, 6, 255, 22, 5, 5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(252, 211, 77);
  doc.text('DEMO MODE:', 1000, 20);
  doc.setTextColor(248, 250, 252);
  doc.text(
    demoUser === 'A' ? 'Demo User A — Lost Item' : 'Demo User B — Finder',
    1065,
    20
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(203, 213, 225);
  doc.text('Reset Demo', 1260, 20);
  doc.text('Police Notice', 1340, 20);

  // Main Header Bar
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 34, W, 62, 'F');
  doc.setDrawColor(30, 41, 59);
  doc.line(0, 96, W, 96);

  // Brand Logo Mark + Wordmark
  doc.setFillColor(229, 57, 53);
  doc.circle(92, 56, 5, 'F');
  doc.setFillColor(67, 160, 71);
  doc.circle(114, 56, 5, 'F');
  doc.setFillColor(226, 232, 240);
  doc.roundedRect(97, 58, 12, 12, 2, 2, 'F');
  doc.setDrawColor(59, 130, 246);
  doc.roundedRect(94, 72, 18, 6, 3, 3, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(248, 250, 252);
  doc.text('LOST', 128, 69);
  doc.setTextColor(96, 165, 250);
  doc.text('LINK', 175, 69);

  // Navigation Links
  const navItems: { id: typeof activeNav; label: string; x: number }[] = [
    { id: 'home', label: 'Home', x: 470 },
    { id: 'search', label: 'Search', x: 545 },
    { id: 'report', label: 'Report', x: 625 },
    { id: 'my-reports', label: 'My Reports', x: 705 },
    { id: 'connections', label: 'Connections', x: 815 },
    { id: 'safety', label: 'Safety', x: 935 },
  ];

  navItems.forEach((item) => {
    const isAct = activeNav === item.id;
    doc.setFont('helvetica', isAct ? 'bold' : 'normal');
    doc.setFontSize(11);
    if (isAct) {
      doc.setTextColor(96, 165, 250);
      doc.text(item.label, item.x, 68);
      doc.setDrawColor(96, 165, 250);
      doc.setLineWidth(2);
      doc.line(item.x, 76, item.x + doc.getTextWidth(item.label), 76);
      doc.setLineWidth(1);
    } else {
      doc.setTextColor(203, 213, 225);
      doc.text(item.label, item.x, 68);
    }
  });

  // Notification badge on Connections
  doc.setFillColor(225, 29, 72);
  doc.circle(902, 64, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text('2', 900, 67);

  // User Profile Chip + Report Belonging Button
  doc.setFillColor(30, 41, 59);
  doc.roundedRect(1065, 48, 175, 34, 7, 7, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text(demoUser === 'A' ? 'Demo User A' : 'Demo User B', 1080, 68);
  doc.setFillColor(51, 65, 85);
  doc.roundedRect(1165, 54, 65, 22, 4, 4, 'F');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(demoUser === 'A' ? 'Lost Item' : 'Finder', 1175, 68);

  doc.setFillColor(37, 99, 235);
  doc.roundedRect(1252, 46, 128, 38, 8, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(255, 255, 255);
  doc.text('Report Belonging', 1270, 69);
}

// ============================================================================
// SCREEN 1: HOME
// ============================================================================
function renderScreen1Home(doc: jsPDF) {
  drawNavbar(doc, 'home', 'A');

  // Hero Container Card
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(80, 125, 1280, 385, 16, 16, 'FD');

  // Badge
  doc.setFillColor(30, 58, 138);
  doc.setDrawColor(59, 130, 246);
  doc.roundedRect(120, 160, 250, 26, 6, 6, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(147, 197, 253);
  doc.text('SRI LANKA CIVIC CONNECTION PLATFORM', 134, 177);

  // Title & Value Proposition
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(42);
  doc.setTextColor(248, 250, 252);
  doc.text('LOST', 120, 235);
  doc.setTextColor(96, 165, 250);
  doc.text('LINK', 238, 235);

  doc.setFontSize(20);
  doc.setTextColor(241, 245, 249);
  doc.text('Connecting people behind lost & found belongings.', 120, 275);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    'Lost something? Found something? LostLink helps the people involved discover',
    120,
    310
  );
  doc.text('and connect with each other across Sri Lanka.', 120, 330);

  // Primary Action Buttons
  doc.setFillColor(225, 29, 72); // bg-rose-600
  doc.roundedRect(120, 360, 195, 48, 10, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(255, 255, 255);
  doc.text('I LOST SOMETHING', 155, 389);

  doc.setFillColor(5, 150, 105); // bg-emerald-600
  doc.roundedRect(330, 360, 205, 48, 10, 10, 'F');
  doc.text('I FOUND SOMETHING', 365, 389);

  doc.setFillColor(30, 41, 59); // bg-slate-100 dark
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(550, 360, 215, 48, 10, 10, 'FD');
  doc.setTextColor(241, 245, 249);
  doc.text('SEARCH LOST & FOUND', 580, 389);

  // Privacy micro-note
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184);
  doc.text(
    'Privacy-first prototype. No police case data, NIC, or banking credentials collected.',
    120,
    442
  );

  // Right Hero Image
  if (imgHero) {
    doc.addImage(imgHero, 'JPEG', 830, 155, 490, 325);
    doc.setFillColor(2, 6, 23);
    doc.rect(830, 415, 490, 65, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(248, 250, 252);
    doc.text('Ordinary Belongings · Community Handover', 848, 440);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(203, 213, 225);
    doc.text(
      'Helping students, commuters, and everyday citizens discover matches and reunite safely.',
      848,
      460
    );
  }

  // How LostLink Works Section
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(96, 165, 250);
  doc.text('THE LOSTLINK JOURNEY', 655, 550);
  doc.setFontSize(22);
  doc.setTextColor(248, 250, 252);
  doc.text('How LostLink Works', 615, 580);

  const steps = [
    {
      num: 'STEP 01',
      title: '1. Report Lost or Found',
      desc: 'Post general details about an everyday belonging you lost or found in a public location.',
    },
    {
      num: 'STEP 02',
      title: '2. Discover Potential Match',
      desc: 'Browse the directory or review rule-based similarity matches by category, district, and date.',
    },
    {
      num: 'STEP 03',
      title: '3. Connect Privately',
      desc: 'Communicate via privacy-conscious in-app messaging to verify a private detail and arrange handover.',
    },
    {
      num: 'STEP 04',
      title: '4. Mutual Confirmation',
      desc: 'Both participants confirm the return to mark the item RECONNECTED and issue a Verified Return.',
    },
  ];

  steps.forEach((st, idx) => {
    const x = 80 + idx * 325;
    doc.setFillColor(15, 23, 42);
    doc.setDrawColor(30, 41, 59);
    doc.roundedRect(x, 610, 305, 165, 14, 14, 'FD');

    doc.setFillColor(30, 58, 138);
    doc.roundedRect(x + 20, 630, 68, 22, 4, 4, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(147, 197, 253);
    doc.text(st.num, x + 30, 645);

    doc.setFontSize(13);
    doc.setTextColor(248, 250, 252);
    doc.text(st.title, x + 20, 680);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(203, 213, 225);
    const lines = doc.splitTextToSize(st.desc, 265);
    doc.text(lines, x + 20, 705);
  });
}

// ============================================================================
// SCREEN 2: REPORT LOST
// ============================================================================
function renderScreen2ReportLost(doc: jsPDF) {
  drawNavbar(doc, 'report', 'A');

  // Header
  doc.setFillColor(136, 19, 55);
  doc.setDrawColor(244, 63, 94);
  doc.roundedRect(240, 120, 180, 24, 5, 5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(253, 164, 175);
  doc.text('REPORT LOST BELONGING', 254, 136);

  doc.setFontSize(26);
  doc.setTextColor(248, 250, 252);
  doc.text('Report something you lost', 240, 172);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    'Provide general details to help someone who found it discover your report.',
    240,
    194
  );

  // Tip Banner
  doc.setFillColor(78, 38, 12);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(240, 210, 960, 42, 10, 10, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(253, 230, 138);
  doc.text(
    'Tip: Keep at least one identifying detail private so you can use it to verify a potential match later (e.g. inner pocket tag or scratch).',
    260,
    235
  );

  // Form Card
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(240, 265, 960, 605, 16, 16, 'FD');

  // Row 1: Category & Item Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('CATEGORY *', 270, 298);
  doc.text('ITEM TITLE *', 735, 298);

  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 306, 440, 38, 7, 7, 'FD');
  doc.roundedRect(735, 306, 435, 38, 7, 7, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(248, 250, 252);
  doc.text('Wallet', 285, 330);
  doc.text('Black Bi-Fold Wallet with Blue Stitching', 750, 330);

  // Row 2: General Description
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('GENERAL DESCRIPTION *', 270, 370);
  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 378, 900, 60, 7, 7, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(248, 250, 252);
  doc.text(
    'Slipped out of my pocket while rushing for the 5:45 PM Kandy commuter train near Fort main ticketing hall.',
    285,
    405
  );

  // Row 3: General Location & District
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('GENERAL LOCATION *', 270, 464);
  doc.text('DISTRICT', 735, 464);

  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 472, 440, 38, 7, 7, 'FD');
  doc.roundedRect(735, 472, 435, 38, 7, 7, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(248, 250, 252);
  doc.text('Colombo Fort Railway Station', 285, 496);
  doc.text('Colombo', 750, 496);

  // Row 4: Date Lost & Approximate Time
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('DATE LOST', 270, 535);
  doc.text('APPROXIMATE TIME', 735, 535);

  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 543, 440, 38, 7, 7, 'FD');
  doc.roundedRect(735, 543, 435, 38, 7, 7, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(248, 250, 252);
  doc.text('2026-09-27', 285, 567);
  doc.text('Approx 05:35 PM', 750, 567);

  // Row 5: Reference Photo (Optional) with Local Preview
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('REFERENCE PHOTO (OPTIONAL)', 270, 606);
  doc.setTextColor(52, 211, 153);
  doc.text('✓ Photo preview ready', 1045, 606);

  doc.setFillColor(19, 28, 49);
  doc.setDrawColor(16, 185, 129);
  doc.roundedRect(270, 614, 900, 92, 12, 12, 'FD');
  if (imgWallet) {
    doc.addImage(imgWallet, 'JPEG', 286, 623, 95, 74);
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(248, 250, 252);
  doc.text('Black Leather Wallet', 400, 644);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(148, 163, 184);
  doc.text('Local file preview · Visible in listing', 400, 662);
  doc.setTextColor(253, 230, 138);
  doc.text(
    'Privacy Note: Do not upload images containing unnecessary sensitive information.',
    400,
    684
  );

  // Row 6: Private Verification Clue & Preferred Contact
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('PRIVATE VERIFICATION CLUE (OPTIONAL)', 270, 732);
  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 740, 900, 36, 7, 7, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text(
    'Contains my transit card and an emergency contact note. Keeping one unique brand detail private.',
    285,
    763
  );

  // Submit Button
  doc.setFillColor(225, 29, 72);
  doc.roundedRect(270, 795, 900, 52, 10, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text('SUBMIT REPORT  →', 655, 826);
}

// ============================================================================
// SCREEN 3: REPORT FOUND
// ============================================================================
function renderScreen3ReportFound(doc: jsPDF) {
  drawNavbar(doc, 'report', 'B');

  // Header
  doc.setFillColor(6, 78, 59);
  doc.setDrawColor(16, 185, 129);
  doc.roundedRect(240, 120, 195, 24, 5, 5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(110, 231, 183);
  doc.text('REPORT FOUND BELONGING', 254, 136);

  doc.setFontSize(26);
  doc.setTextColor(248, 250, 252);
  doc.text('Report something you found', 240, 172);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    'Help reunite an everyday belonging with its owner by submitting public details.',
    240,
    194
  );

  // Sensitive Info Protection Callout
  doc.setFillColor(88, 18, 42);
  doc.setDrawColor(244, 63, 94);
  doc.roundedRect(240, 210, 960, 44, 10, 10, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(253, 164, 175);
  doc.text(
    'Please protect sensitive information: Do not publicly post full ID numbers, passport numbers, bank-card info, OTPs, or private addresses.',
    260,
    236
  );

  // Form Card
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(240, 265, 960, 605, 16, 16, 'FD');

  // Row 1: Category & General Item Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('CATEGORY *', 270, 298);
  doc.text('ITEM TITLE *', 735, 298);

  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 306, 440, 38, 7, 7, 'FD');
  doc.roundedRect(735, 306, 435, 38, 7, 7, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(248, 250, 252);
  doc.text('Wallet', 285, 330);
  doc.text('Black Leather Bi-Fold Wallet', 750, 330);

  // Row 2: General Description
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('GENERAL DESCRIPTION *', 270, 370);
  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 378, 900, 60, 7, 7, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(248, 250, 252);
  doc.text(
    'Found on the counter near ticket counter 3. Contains a student transit pass and cards (names withheld for privacy). In good condition.',
    285,
    405
  );

  // Row 3: General Location & District
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('GENERAL LOCATION *', 270, 464);
  doc.text('DISTRICT', 735, 464);

  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 472, 440, 38, 7, 7, 'FD');
  doc.roundedRect(735, 472, 435, 38, 7, 7, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(248, 250, 252);
  doc.text('Colombo Fort Railway Station', 285, 496);
  doc.text('Colombo', 750, 496);

  // Row 4: Date Found & Approximate Time
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('DATE FOUND', 270, 535);
  doc.text('APPROXIMATE TIME', 735, 535);

  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 543, 440, 38, 7, 7, 'FD');
  doc.roundedRect(735, 543, 435, 38, 7, 7, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(248, 250, 252);
  doc.text('2026-09-27', 285, 567);
  doc.text('Around 05:40 PM', 750, 567);

  // Row 5: Item Photo with Local Preview
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('REFERENCE PHOTO (OPTIONAL)', 270, 606);
  doc.setTextColor(52, 211, 153);
  doc.text('✓ Photo preview ready', 1045, 606);

  doc.setFillColor(19, 28, 49);
  doc.setDrawColor(16, 185, 129);
  doc.roundedRect(270, 614, 900, 92, 12, 12, 'FD');
  if (imgWallet) {
    doc.addImage(imgWallet, 'JPEG', 286, 623, 95, 74);
  }
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(248, 250, 252);
  doc.text('Black Leather Wallet', 400, 644);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(148, 163, 184);
  doc.text('Local file preview · Visible in listing', 400, 662);
  doc.setTextColor(110, 231, 183);
  doc.text(
    'Community Finder Recognition: Eligible for LostLink Verified Return after mutual confirmation.',
    400,
    684
  );

  // Row 6: Verification Detail Kept In Mind
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('PRIVATE VERIFICATION CLUE (FOR VERIFICATION)', 270, 732);
  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(270, 740, 900, 36, 7, 7, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text(
    'Has a distinctive faint white scratch near the inner coin fold.',
    285,
    763
  );

  // Submit Button
  doc.setFillColor(5, 150, 105);
  doc.roundedRect(270, 795, 900, 52, 10, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text('SUBMIT REPORT  →', 655, 826);
}

// ============================================================================
// SCREEN 4: DISCOVER / BROWSE
// ============================================================================
function renderScreen4Browse(doc: jsPDF) {
  drawNavbar(doc, 'search', 'A');

  // Header
  doc.setFillColor(51, 65, 85);
  doc.roundedRect(80, 118, 155, 20, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(241, 245, 249);
  doc.text('COMMUNITY DIRECTORY', 90, 132);

  doc.setFontSize(26);
  doc.setTextColor(248, 250, 252);
  doc.text('Search Lost & Found', 80, 166);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(203, 213, 225);
  doc.text(
    'Search ordinary belongings lost or found across Sri Lanka. Instant filters by type, category, location, and status.',
    80,
    186
  );

  // Filter Control Strip Card
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(80, 204, 1280, 142, 14, 14, 'FD');

  // Segmented Type Tabs: ALL (6) | LOST (3) | FOUND (3)
  doc.setFillColor(30, 41, 59);
  doc.roundedRect(100, 218, 290, 34, 7, 7, 'F');
  doc.setFillColor(15, 23, 42);
  doc.roundedRect(104, 221, 85, 28, 5, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(248, 250, 252);
  doc.text('ALL (6)', 125, 239);
  doc.setTextColor(253, 164, 175);
  doc.text('● LOST (3)', 205, 239);
  doc.setTextColor(110, 231, 183);
  doc.text('● FOUND (3)', 298, 239);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(148, 163, 184);
  doc.text('Showing 6 of 6 belongings', 1185, 239);

  // Filter Inputs Row
  const filterBoxes = [
    { x: 100, w: 300, text: 'Search keyword (Wallet, Samsung)...' },
    { x: 415, w: 280, text: 'Location (e.g. Colombo Fort)...' },
    { x: 710, w: 200, text: 'All Categories  ▾' },
    { x: 925, w: 200, text: 'All Districts  ▾' },
    { x: 1140, w: 200, text: 'All Dates  ▾' },
  ];
  filterBoxes.forEach((fb) => {
    doc.setFillColor(30, 41, 59);
    doc.setDrawColor(51, 65, 85);
    doc.roundedRect(fb.x, 264, fb.w, 36, 7, 7, 'FD');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(203, 213, 225);
    doc.text(fb.text, fb.x + 14, 286);
  });

  // Quick Category Pills
  const pills = ['All', 'Phone', 'Wallet', 'ID / Document', 'Bag', 'Keys', 'Electronics'];
  let px = 160;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text('Quick:', 100, 326);
  pills.forEach((p, idx) => {
    const pw = doc.getTextWidth(p) + 24;
    doc.setFillColor(idx === 0 ? 37 : 30, idx === 0 ? 99 : 41, idx === 0 ? 235 : 59);
    doc.roundedRect(px, 312, pw, 22, 11, 11, 'F');
    doc.setTextColor(248, 250, 252);
    doc.text(p, px + 12, 326);
    px += pw + 8;
  });

  // 3 Item Cards from INITIAL_ITEMS
  const topItems = INITIAL_ITEMS.slice(0, 3);
  topItems.forEach((item, idx) => {
    const cx = 80 + idx * 435;
    const cy = 368;
    const cw = 410;
    const ch = 490;

    doc.setFillColor(15, 23, 42);
    doc.setDrawColor(30, 41, 59);
    doc.roundedRect(cx, cy, cw, ch, 14, 14, 'FD');

    const itemImg = getItemImage(item.imageUrl);
    if (itemImg) {
      doc.addImage(itemImg, 'JPEG', cx + 2, cy + 2, cw - 4, 195);
    }

    // Type badge (LOST / FOUND)
    const isLost = item.type === 'lost';
    doc.setFillColor(isLost ? 225 : 5, isLost ? 29 : 150, isLost ? 72 : 105);
    doc.roundedRect(cx + 16, cy + 16, 78, 24, 5, 5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(255, 255, 255);
    doc.text(isLost ? '● LOST' : '● FOUND', cx + 26, cy + 31);

    // Status badge
    doc.setFillColor(15, 23, 42);
    doc.setDrawColor(59, 130, 246);
    doc.roundedRect(cx + cw - 145, cy + 16, 129, 24, 5, 5, 'FD');
    doc.setTextColor(147, 197, 253);
    doc.text(item.status, cx + cw - 135, cy + 31);

    // Category & Ref
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text(`${item.category.toUpperCase()}  ·  #${item.id}`, cx + 20, cy + 224);

    // Title
    doc.setFontSize(14);
    doc.setTextColor(248, 250, 252);
    doc.text(item.title, cx + 20, cy + 250);

    // Description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(203, 213, 225);
    const descLines = doc.splitTextToSize(item.description, cw - 40);
    doc.text(descLines.slice(0, 3), cx + 20, cy + 276);

    // Location & Date metadata
    doc.setDrawColor(30, 41, 59);
    doc.line(cx + 20, cy + 345, cx + cw - 20, cy + 345);
    doc.setFontSize(9.5);
    doc.setTextColor(148, 163, 184);
    doc.text(`Location: ${item.generalLocation} (${item.district})`, cx + 20, cy + 368);
    doc.text(`Date: ${item.date} · ${item.approxTime}`, cx + 20, cy + 390);

    // View Details Button
    doc.setFillColor(30, 41, 59);
    doc.setDrawColor(51, 65, 85);
    doc.roundedRect(cx + 20, cy + 418, cw - 40, 44, 8, 8, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(96, 165, 250);
    doc.text('View Details & Potential Match  →', cx + 110, cy + 445);
  });
}

// ============================================================================
// SCREEN 5: POTENTIAL MATCH
// ============================================================================
function renderScreen5Match(doc: jsPDF) {
  drawNavbar(doc, 'search', 'A');

  const match = INITIAL_POTENTIAL_MATCHES[0];
  const lostItem = INITIAL_ITEMS.find((i) => i.id === match.lostReportId)!;
  const foundItem = INITIAL_ITEMS.find((i) => i.id === match.foundReportId)!;

  // Header
  doc.setFillColor(30, 58, 138);
  doc.setDrawColor(59, 130, 246);
  doc.roundedRect(555, 118, 330, 26, 6, 6, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(147, 197, 253);
  doc.text(`✦ ${match.similarityLabel.toUpperCase()}`, 575, 135);

  doc.setFontSize(26);
  doc.setTextColor(248, 250, 252);
  doc.text('This may be a potential match.', 525, 174);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(203, 213, 225);
  doc.text(
    'Comparing as Demo User A (Lost Item). Review the reported characteristics below.',
    470,
    196
  );

  // Side-by-Side Comparison Cards
  // Left Card: LOST REPORT (YOUR REPORT)
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(244, 63, 94);
  doc.setLineWidth(2);
  doc.roundedRect(140, 220, 560, 350, 14, 14, 'FD');
  doc.setLineWidth(1);

  doc.setFillColor(136, 19, 55);
  doc.roundedRect(165, 242, 235, 24, 5, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(253, 164, 175);
  doc.text('● LOST REPORT (YOUR REPORT)', 175, 258);
  doc.setTextColor(148, 163, 184);
  doc.text(`Ref: #${lostItem.id}`, 615, 258);

  doc.setFontSize(16);
  doc.setTextColor(248, 250, 252);
  doc.text(lostItem.title, 165, 295);

  const leftMeta = [
    ['Category:', lostItem.category],
    ['General Location:', lostItem.generalLocation],
    ['District:', lostItem.district],
    ['Date:', lostItem.date],
    ['Time:', lostItem.approxTime],
  ];
  leftMeta.forEach(([k, v], i) => {
    const y = 330 + i * 28;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(148, 163, 184);
    doc.text(k, 165, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(248, 250, 252);
    doc.text(v, 320, y);
  });

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text(doc.splitTextToSize(`"${lostItem.description}"`, 510), 165, 495);

  // Right Card: FOUND REPORT
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(16, 185, 129);
  doc.roundedRect(740, 220, 560, 350, 14, 14, 'FD');

  doc.setFillColor(6, 78, 59);
  doc.roundedRect(765, 242, 145, 24, 5, 5, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(110, 231, 183);
  doc.text('● FOUND REPORT', 775, 258);
  doc.setTextColor(148, 163, 184);
  doc.text(`Ref: #${foundItem.id}`, 1215, 258);

  doc.setFontSize(16);
  doc.setTextColor(248, 250, 252);
  doc.text(foundItem.title, 765, 295);

  const rightMeta = [
    ['Category:', foundItem.category],
    ['General Location:', foundItem.generalLocation],
    ['District:', foundItem.district],
    ['Date:', foundItem.date],
    ['Time:', foundItem.approxTime],
  ];
  rightMeta.forEach(([k, v], i) => {
    const y = 330 + i * 28;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10.5);
    doc.setTextColor(148, 163, 184);
    doc.text(k, 765, y);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(248, 250, 252);
    doc.text(v, 920, y);
  });

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(10);
  doc.setTextColor(203, 213, 225);
  doc.text(doc.splitTextToSize(`"${foundItem.description}"`, 510), 765, 495);

  // Matching Characteristics Observed
  doc.setFillColor(19, 28, 49);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(140, 590, 1160, 105, 14, 14, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  doc.text('MATCHING CHARACTERISTICS OBSERVED', 165, 616);

  match.matchScoreReasons.slice(0, 3).forEach((reason, idx) => {
    const rx = 165 + idx * 375;
    doc.setFillColor(15, 23, 42);
    doc.setDrawColor(30, 41, 59);
    doc.roundedRect(rx, 630, 355, 44, 8, 8, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(52, 211, 153);
    doc.text('✓', rx + 14, 656);
    doc.setTextColor(241, 245, 249);
    doc.text(reason, rx + 32, 656);
  });

  // Important Notice
  doc.setFillColor(78, 38, 12);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(140, 712, 1160, 56, 10, 10, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(253, 230, 138);
  doc.text(
    'Important Notice: LostLink does NOT claim "This is your item." This may only be a potential match. Participants are responsible for verifying unique details and ensuring safe return arrangements.',
    165,
    744
  );

  // Action Buttons
  doc.setFillColor(37, 99, 235);
  doc.roundedRect(140, 788, 880, 54, 10, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(255, 255, 255);
  doc.text('REQUEST CONNECTION  →', 505, 820);

  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(1040, 788, 260, 54, 10, 10, 'FD');
  doc.setTextColor(226, 232, 240);
  doc.text('✕  NOT A MATCH', 1120, 820);
}

// ============================================================================
// SCREEN 6: CONNECTION & PRIVATE MESSAGING
// ============================================================================
function renderScreen6Connection(doc: jsPDF) {
  drawNavbar(doc, 'connections', 'A');

  const conn = INITIAL_CONNECTIONS[0];

  // Demo Perspective Banner
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(240, 115, 960, 42, 10, 10, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(252, 211, 77);
  doc.text('DEMO MODE:', 260, 140);
  doc.setTextColor(248, 250, 252);
  doc.text(
    'Chatting as Demo User A (Owner / Lost Item)  ·  Messages sync instantly with Demo User B',
    335,
    140
  );

  // Connection Header Card
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(240, 170, 960, 125, 14, 14, 'FD');

  doc.setFillColor(30, 58, 138);
  doc.roundedRect(265, 188, 95, 22, 4, 4, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(147, 197, 253);
  doc.text(conn.status, 275, 203);

  doc.setFontSize(19);
  doc.setTextColor(248, 250, 252);
  doc.text('Potential Match Connection', 265, 234);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    'Connected with Demo User B (Finder) regarding Black Leather Bi-Fold Wallet',
    265,
    255
  );

  // Action Buttons in Header
  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(785, 200, 195, 42, 8, 8, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('✓  Mark Return Arranged', 810, 225);

  doc.setFillColor(37, 99, 235);
  doc.roundedRect(995, 200, 185, 42, 8, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.text('Return Confirmation  →', 1020, 225);

  // Privacy Guidance Banner
  doc.setFillColor(78, 38, 12);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(240, 308, 960, 52, 10, 10, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(253, 230, 138);
  doc.text(
    'Privacy-Conscious Conversation: Discuss the potential match privately. Do not share banking details, OTPs, passwords, or pay advance shipping fees. Arrange handovers in safe, busy public spaces.',
    265,
    338
  );

  // Chat Thread Container
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(240, 374, 960, 410, 14, 14, 'FD');

  // Chat Top Bar
  doc.setFillColor(19, 28, 49);
  doc.roundedRect(242, 376, 956, 46, 12, 12, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(248, 250, 252);
  doc.text('Demo User B (Finder)  ·  Protected In-App Channel', 270, 404);
  doc.setTextColor(52, 211, 153);
  doc.text('● Active Channel', 1075, 404);

  // Chat Messages
  let my = 442;
  conn.messages.forEach((msg) => {
    const isMe = msg.sender === 'lost_person';
    const bx = isMe ? 540 : 270;
    const bw = 630;
    const bh = 68;

    if (isMe) {
      doc.setFillColor(37, 99, 235);
      doc.roundedRect(bx, my, bw, bh, 10, 10, 'F');
    } else {
      doc.setFillColor(30, 41, 59);
      doc.setDrawColor(51, 65, 85);
      doc.roundedRect(bx, my, bw, bh, 10, 10, 'FD');
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(isMe ? 219 : 148, isMe ? 234 : 163, isMe ? 254 : 184);
    doc.text(`${msg.senderName}  ·  ${msg.timestamp}`, bx + 16, my + 20);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(248, 250, 252);
    const lines = doc.splitTextToSize(msg.text, bw - 32);
    doc.text(lines.slice(0, 2), bx + 16, my + 40);

    my += 82;
  });

  // Chat Input Bar
  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(265, 718, 795, 46, 8, 8, 'FD');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(148, 163, 184);
  doc.text('Type a message (e.g. verify detail or arrange meeting)...', 285, 746);

  doc.setFillColor(37, 99, 235);
  doc.roundedRect(1075, 718, 100, 46, 8, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text('Send  →', 1102, 746);

  // Safe Handover Guidance Footer
  doc.setFillColor(30, 41, 59);
  doc.roundedRect(240, 798, 960, 56, 10, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(241, 245, 249);
  doc.text('Recommended Safe Handover:', 265, 820);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(203, 213, 225);
  doc.text(
    'Meet in daylight at a well-known public facility such as a railway station inquiries counter, university security desk, or public foyer.',
    265,
    838
  );
}

// ============================================================================
// SCREEN 7: RETURN / MUTUAL CONFIRMATION
// ============================================================================
function renderScreen7Confirmation(doc: jsPDF) {
  drawNavbar(doc, 'connections', 'A');

  const conn = INITIAL_CONNECTIONS[1]; // conn-2 (RETURN ARRANGED, finderConfirmed: true, receiverConfirmed: false)

  // Demo Banner
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(280, 120, 880, 44, 10, 10, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(252, 211, 77);
  doc.text('DEMO MODE:', 300, 147);
  doc.setTextColor(248, 250, 252);
  doc.text(
    'Viewing as Demo User A (Lost Item)  ·  Finder has already confirmed handover!',
    375,
    147
  );

  // Main Confirmation Card
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(280, 180, 880, 670, 16, 16, 'FD');

  // Status Pill
  doc.setFillColor(78, 38, 12);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(575, 205, 290, 26, 6, 6, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(253, 230, 138);
  doc.text('STATUS: AWAITING OTHER CONFIRMATION', 595, 222);

  doc.setFontSize(28);
  doc.setTextColor(248, 250, 252);
  doc.text('Has the item been returned?', 525, 265);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(203, 213, 225);
  doc.text(
    'LostLink marks the item as successfully reconnected only after both participants confirm.',
    475,
    290
  );

  // Two-Sided Confirmation Cards
  // Left Card: SIDE 1 — FINDER (CONFIRMED)
  doc.setFillColor(6, 78, 59);
  doc.setDrawColor(16, 185, 129);
  doc.setLineWidth(2);
  doc.roundedRect(320, 320, 385, 260, 14, 14, 'FD');
  doc.setLineWidth(1);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(110, 231, 183);
  doc.text('SIDE 1: FINDER', 345, 350);
  doc.text('✓ CONFIRMED', 600, 350);

  doc.setFontSize(16);
  doc.setTextColor(248, 250, 252);
  doc.text('Demo User B (Finder)', 345, 385);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    doc.splitTextToSize(
      'Confirms that the found item (Navy Blue Canvas Backpack) was handed over to the person who reported losing it.',
      335
    ),
    345,
    415
  );

  doc.setFillColor(5, 150, 105);
  doc.roundedRect(345, 510, 335, 46, 8, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text('✓  I RETURNED THE ITEM (CONFIRMED)', 388, 538);

  // Right Card: SIDE 2 — PERSON WHO LOST IT (YOUR TURN)
  doc.setFillColor(19, 28, 49);
  doc.setDrawColor(59, 130, 246);
  doc.setLineWidth(2);
  doc.roundedRect(735, 320, 385, 260, 14, 14, 'FD');
  doc.setLineWidth(1);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(147, 197, 253);
  doc.text('SIDE 2: PERSON WHO LOST IT (YOUR TURN)', 760, 350);

  doc.setFontSize(16);
  doc.setTextColor(248, 250, 252);
  doc.text('Demo User A (You)', 760, 385);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    doc.splitTextToSize(
      'Confirms that the item (Blue Laptop Backpack - University Library) was safely received back from the finder.',
      335
    ),
    760,
    415
  );

  doc.setFillColor(37, 99, 235);
  doc.roundedRect(760, 510, 335, 46, 8, 8, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text('I RECEIVED THE ITEM  →', 855, 538);

  // Waiting State Callout
  doc.setFillColor(78, 38, 12);
  doc.setDrawColor(245, 158, 11);
  doc.roundedRect(320, 610, 800, 110, 12, 12, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(253, 230, 138);
  doc.text('Waiting for your confirmation (Demo User A)', 350, 642);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(254, 243, 199);
  doc.text(
    'One confirmation recorded (Finder confirmed). Status is currently AWAITING OTHER CONFIRMATION.',
    350,
    668
  );
  doc.text(
    'Once both participants confirm, the item will be marked as RECONNECTED and generate a Verified Return.',
    350,
    690
  );

  // Footer note inside card
  doc.setFontSize(9.5);
  doc.setTextColor(148, 163, 184);
  doc.text(
    'Mutual confirmation protects both participants and unlocks LostLink Verified Return recognition.',
    460,
    785
  );
}

// ============================================================================
// SCREEN 8: RECONNECTED / VERIFIED RETURN
// ============================================================================
function renderScreen8VerifiedReturn(doc: jsPDF) {
  drawNavbar(doc, 'connections', 'A');

  const vr = INITIAL_VERIFIED_RETURNS[0];

  // Certificate Frame Card
  doc.setFillColor(15, 23, 42);
  doc.setDrawColor(59, 130, 246);
  doc.setLineWidth(2.5);
  doc.roundedRect(280, 130, 880, 720, 20, 20, 'FD');
  doc.setLineWidth(1);

  // Top Bar inside Certificate
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(248, 250, 252);
  doc.text('LOST', 330, 178);
  doc.setTextColor(96, 165, 250);
  doc.text('LINK', 375, 178);

  doc.setFillColor(6, 78, 59);
  doc.setDrawColor(16, 185, 129);
  doc.roundedRect(920, 160, 190, 26, 6, 6, 'FD');
  doc.setFontSize(9);
  doc.setTextColor(110, 231, 183);
  doc.text('● STATUS: RECONNECTED', 935, 177);

  doc.setDrawColor(30, 41, 59);
  doc.line(330, 202, 1110, 202);

  // Award Seal Circle
  doc.setFillColor(78, 38, 12);
  doc.setDrawColor(245, 158, 11);
  doc.circle(720, 255, 32, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(251, 191, 36);
  doc.text('★', 713, 262);

  // Title & Subtitle
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(30);
  doc.setTextColor(248, 250, 252);
  doc.text('LOSTLINK VERIFIED RETURN', 495, 325);

  doc.setFontSize(14);
  doc.setTextColor(241, 245, 249);
  doc.text('Successfully helped return a lost item through LostLink.', 525, 358);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(52, 211, 153);
  doc.text('✓ Confirmed by both participants.', 630, 384);

  // Recipient & Metadata Box
  doc.setFillColor(19, 28, 49);
  doc.setDrawColor(30, 41, 59);
  doc.roundedRect(420, 410, 600, 225, 14, 14, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text('FINDER RECOGNITION AWARDED TO', 625, 442);

  doc.setFontSize(20);
  doc.setTextColor(248, 250, 252);
  doc.text(`${vr.finderDisplayName} (Demo User B — Finder)`, 560, 474);

  doc.setDrawColor(30, 41, 59);
  doc.line(450, 495, 990, 495);

  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text('DATE OF MUTUAL CONFIRMATION', 475, 522);
  doc.text('CERTIFICATE ID', 810, 522);

  doc.setFontSize(13);
  doc.setTextColor(241, 245, 249);
  doc.text(vr.confirmedDate, 515, 548);
  doc.setTextColor(96, 165, 250);
  doc.text(vr.certificateId, 795, 548);

  doc.line(450, 572, 990, 572);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    `Recognizing the safe return of "${vr.itemTitle}" (${vr.category}) at ${vr.generalLocation}.`,
    475,
    604
  );

  // Non-Legal Explicit Disclaimer
  doc.setFillColor(30, 41, 59);
  doc.roundedRect(380, 655, 680, 75, 10, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(226, 232, 240);
  doc.text('Non-Legal Acknowledgment Notice:', 625, 678);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(203, 213, 225);
  doc.text(
    doc.splitTextToSize(
      'This document represents a community recognition issued upon mutual digital confirmation by two participants. It does not constitute legal proof of title, ownership verification, or official police clearance.',
      640
    ),
    400,
    696
  );

  // Action Buttons
  doc.setFillColor(37, 99, 235);
  doc.roundedRect(460, 758, 250, 48, 10, 10, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(255, 255, 255);
  doc.text('DOWNLOAD CERTIFICATE', 515, 787);

  doc.setFillColor(30, 41, 59);
  doc.setDrawColor(51, 65, 85);
  doc.roundedRect(730, 758, 250, 48, 10, 10, 'FD');
  doc.setTextColor(226, 232, 240);
  doc.text('SHARE RECOGNITION', 795, 787);
}

function main() {
  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'pt',
    format: [W, H],
  });

  // Page 1: Home
  renderScreen1Home(doc);

  // Page 2: Report Lost
  doc.addPage([W, H], 'landscape');
  renderScreen2ReportLost(doc);

  // Page 3: Report Found
  doc.addPage([W, H], 'landscape');
  renderScreen3ReportFound(doc);

  // Page 4: Browse / Discover
  doc.addPage([W, H], 'landscape');
  renderScreen4Browse(doc);

  // Page 5: Potential Match
  doc.addPage([W, H], 'landscape');
  renderScreen5Match(doc);

  // Page 6: Connection
  doc.addPage([W, H], 'landscape');
  renderScreen6Connection(doc);

  // Page 7: Return / Mutual Confirmation
  doc.addPage([W, H], 'landscape');
  renderScreen7Confirmation(doc);

  // Page 8: Reconnected / Verified Return
  doc.addPage([W, H], 'landscape');
  renderScreen8VerifiedReturn(doc);

  const pdfBuffer = Buffer.from(doc.output('arraybuffer'));
  const rootOut = path.resolve(process.cwd(), 'LostLink_Prototype_Screens_Slide5.pdf');
  const publicDir = path.resolve(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }
  const publicOut = path.resolve(publicDir, 'LostLink_Prototype_Screens_Slide5.pdf');

  fs.writeFileSync(rootOut, pdfBuffer);
  fs.writeFileSync(publicOut, pdfBuffer);
  console.log(`Generated ${rootOut} (${pdfBuffer.length} bytes)`);
  console.log(`Generated ${publicOut} (${pdfBuffer.length} bytes)`);
}

main();
