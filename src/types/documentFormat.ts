export type PaperPreset = 'A4' | 'F4' | 'Letter' | 'A5' | 'Half-Folio' | 'Custom';
export type PaperOrientation = 'portrait' | 'landscape';
export type TextAlignOption = 'left' | 'center' | 'right' | 'justify';
export type VerticalAlignOption = 'top' | 'middle' | 'bottom';

export interface PaperLayoutConfig {
  preset: PaperPreset;
  orientation: PaperOrientation;
  /** Width in millimeters when in portrait orientation (swapped automatically when landscape) */
  widthMm: number;
  /** Height in millimeters when in portrait orientation (swapped automatically when landscape) */
  heightMm: number;
  marginTopMm: number;
  marginBottomMm: number;
  marginLeftMm: number;
  marginRightMm: number;
}

export interface TextElementStyle {
  fontFamily?: string;
  fontSizePx?: number;
  color?: string;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  textAlign?: TextAlignOption;
  lineHeight?: number;
  letterSpacingPx?: number;
  backgroundColor?: string;
  /** Individual horizontal offset in pixels (negative = left, positive = right) */
  offsetX?: number;
  /** Individual vertical offset in pixels (negative = up, positive = down) */
  offsetY?: number;
  /** Individual top margin / spacing in pixels */
  marginTopPx?: number;
  /** Individual bottom margin / spacing in pixels */
  marginBottomPx?: number;
}

export interface WeeklyTableVisualConfig {
  borderColor: string;
  borderWidthPx: number;
  rowHeightPx: number;
  cellPaddingX: number;
  cellPaddingY: number;
  verticalAlign: VerticalAlignOption;
  headerBgColor: string;
  subtotalBgColor: string;
  totalBgColor: string;
  rowBgColor: string;
  zebraBgColor: string;
  columnWidths: {
    date: number;
    no: number;
    name: number;
    amount: number;
    note: number;
  };
}

export interface ReceiptTableVisualConfig {
  borderColor: string;
  borderWidthPx: number;
  rowHeightPx: number;
  cellPaddingX: number;
  cellPaddingY: number;
  verticalAlign: VerticalAlignOption;
  labelColWidthPercent: number;
  amountBoxBgColor: string;
  outerBorderColor: string;
  outerBorderWidthPx: number;
  showPageBorder?: boolean;
  pageBorderStyle?: 'solid' | 'double' | 'dashed';
  innerBorderVisible?: boolean;
  docOffsetXMm?: number;
  docOffsetYMm?: number;
  sectionGapPx?: number;
  signatoryGapPx?: number;
  signatorySpaceHeightPx?: number;
  signatoryOffsetYMm?: number;
  // Exact Word source format controls:
  headerRowHeightPx?: number;
  showHorizontalBorders?: boolean;
  horizontalBorderStyle?: 'solid' | 'dashed' | 'dotted';
  verticalDividerStyle?: 'dotted' | 'solid' | 'dashed' | 'none';
  verticalDividerColor?: string;
  verticalDividerWidthPx?: number;
  dottedLineStyle?: 'dotted' | 'dashed' | 'solid';
  dottedLineColor?: string;
  dottedLineWidthPx?: number;
  sig1ColWidthPercent?: number;
  sig2ColWidthPercent?: number;
  sig3ColWidthPercent?: number;
  showSigDividers?: boolean;
  showTerbilangParenLine?: boolean;
  showOptionalMetaFooter?: boolean;
  // Church Logo inside Receipt Kop / Header
  showReceiptLogo?: boolean;
  receiptLogoSizePx?: number;
  receiptLogoPosition?: 'left' | 'center' | 'right';
  receiptLogoOffsetX?: number;
  receiptLogoOffsetY?: number;
}

export type WeeklyElementKey =
  | 'all'
  | 'kop'
  | 'tableTitle'
  | 'columnHeaders'
  | 'sectionA'
  | 'sectionB'
  | 'sectionC'
  | 'sectionD'
  | 'sectionE'
  | 'sectionF'
  | 'sectionG'
  | 'sectionH'
  | 'itemNo'
  | 'itemName'
  | 'subHeader'
  | 'dateCell'
  | 'amountCell'
  | 'noteCell'
  | 'subtotalRow'
  | 'grandTotalLabel'
  | 'grandTotalAmount'
  | 'terbilang'
  | 'signatoryHeader'
  | 'signatoryName'
  | 'signatoryRole';

export type ReceiptElementKey =
  | 'all'
  | 'kop'
  | 'title'
  | 'subtitle1'
  | 'subtitle2'
  | 'receiptNumber'
  | 'openingText'
  | 'labelReceivedFrom'
  | 'valueReceivedFrom'
  | 'labelSector'
  | 'valueSector'
  | 'labelCategory'
  | 'valueCategory'
  | 'labelPurpose'
  | 'valuePurpose'
  | 'labelPayment'
  | 'valuePayment'
  | 'amountLabel'
  | 'amountValue'
  | 'terbilang'
  | 'terbilangParen'
  | 'closingText'
  | 'placeDate'
  | 'signatoryHeader'
  | 'signatoryName'
  | 'signatoryRole'
  | 'sig1Header'
  | 'sig1Name'
  | 'sig1Role'
  | 'sig2Header'
  | 'sig2Name'
  | 'sig2Role'
  | 'sig3Header'
  | 'sig3Name'
  | 'sig3Role'
  | 'footerNote';

export type ReceiptCustomTextKey =
  | 'kopSynod'
  | 'kopChurch'
  | 'kopResort'
  | 'title'
  | 'subtitle1'
  | 'subtitle2'
  | 'receiptNumberPrefix'
  | 'openingText'
  | 'labelReceivedFrom'
  | 'labelSector'
  | 'labelCategory'
  | 'labelPurpose'
  | 'labelPayment'
  | 'amountLabel'
  | 'terbilangLabel'
  | 'terbilangParenText'
  | 'closingText'
  | 'placeText'
  | 'dateText'
  | 'yearText'
  | 'sig1Header'
  | 'sig1Name'
  | 'sig1Role'
  | 'sig2Header'
  | 'sig2Name'
  | 'sig2Role'
  | 'sig3Header'
  | 'sig3Name'
  | 'sig3Role'
  | 'footerNote';

export interface WeeklyDocumentFormat {
  paper: PaperLayoutConfig;
  table: WeeklyTableVisualConfig;
  elements: Partial<Record<WeeklyElementKey, TextElementStyle>>;
}

export interface ReceiptDocumentFormat {
  paper: PaperLayoutConfig;
  table: ReceiptTableVisualConfig;
  elements: Partial<Record<ReceiptElementKey, TextElementStyle>>;
  /** Optional individual wording overrides per receipt element (never mutates source defaults unless filled) */
  customTexts?: Partial<Record<ReceiptCustomTextKey, string>>;
}

export interface DocumentFormatSettings {
  weekly: WeeklyDocumentFormat;
  receipt: ReceiptDocumentFormat;
  /** Optional per-period overrides for Weekly Table, keyed by `${year}-${month}-${week}` */
  weeklyPeriodOverrides?: Record<string, WeeklyDocumentFormat>;
}

export interface ElementMeta<K extends string> {
  key: K;
  label: string;
  group: string;
  hint: string;
}

export const WEEKLY_ELEMENT_META: ElementMeta<WeeklyElementKey>[] = [
  { key: 'all', label: 'Seluruh Dokumen (Dasar)', group: 'Umum', hint: 'Huruf & gaya dasar jika elemen tidak diatur khusus.' },
  { key: 'kop', label: 'Kop Gereja (BNKP / Jemaat)', group: 'Judul & Kop', hint: 'Baris nama sinode dan jemaat di kop.' },
  { key: 'tableTitle', label: 'Judul Tabel Mingguan', group: 'Judul & Kop', hint: 'Judul Catatan Persembahan di atas tabel.' },
  { key: 'columnHeaders', label: 'Judul Kolom Tabel', group: 'Judul & Kop', hint: 'Hari/Tanggal, No, Jenis persembahan, Jumlah, Keterangan.' },
  { key: 'sectionA', label: 'Bagian A. Kas Gereja', group: 'Bagian A–H', hint: 'Hanya memengaruhi Bagian A.' },
  { key: 'sectionB', label: 'Bagian B. Kas Panitia Pembangunan', group: 'Bagian A–H', hint: 'Hanya memengaruhi Bagian B.' },
  { key: 'sectionC', label: 'Bagian C. Komisi Diakonia', group: 'Bagian A–H', hint: 'Hanya memengaruhi Bagian C.' },
  { key: 'sectionD', label: 'Bagian D. Komisi Pelayanan Anak', group: 'Bagian A–H', hint: 'Hanya memengaruhi Bagian D.' },
  { key: 'sectionE', label: 'Bagian E. Komisi Remaja dan Pemuda', group: 'Bagian A–H', hint: 'Hanya memengaruhi Bagian E.' },
  { key: 'sectionF', label: 'Bagian F. Komisi Perempuan', group: 'Bagian A–H', hint: 'Hanya memengaruhi Bagian F.' },
  { key: 'sectionG', label: 'Bagian G. Komisi Bapak', group: 'Bagian A–H', hint: 'Hanya memengaruhi Bagian G.' },
  { key: 'sectionH', label: 'Bagian H. Sektor', group: 'Bagian A–H', hint: 'Hanya memengaruhi Bagian H.' },
  { key: 'dateCell', label: 'Kolom Hari/Tanggal', group: 'Isi Tabel', hint: 'Isi tanggal setiap baris.' },
  { key: 'itemNo', label: 'Nomor Urut Baris', group: 'Isi Tabel', hint: 'Angka / huruf nomor baris.' },
  { key: 'itemName', label: 'Nama Jenis Persembahan', group: 'Isi Tabel', hint: 'Seluruh tulisan nama jenis persembahan.' },
  { key: 'subHeader', label: 'Subbagian (Sektor I–V)', group: 'Isi Tabel', hint: 'Baris subjudul seperti Sektor I–V.' },
  { key: 'amountCell', label: 'Angka Jumlah Persembahan', group: 'Isi Tabel', hint: 'Hanya nominal rupiah tiap baris.' },
  { key: 'noteCell', label: 'Kolom Keterangan', group: 'Isi Tabel', hint: 'Isi keterangan tiap baris.' },
  { key: 'subtotalRow', label: 'Baris Jumlah Tiap Bagian', group: 'Jumlah & Total', hint: 'Baris Jumlah / subtotal A–H.' },
  { key: 'grandTotalLabel', label: 'Tulisan Jumlah Total', group: 'Jumlah & Total', hint: 'Teks JUMALAH TOTAL A-B-C-D-E-F-G-H.' },
  { key: 'grandTotalAmount', label: 'Angka Jumlah Total', group: 'Jumlah & Total', hint: 'Nominal akhir total keseluruhan.' },
  { key: 'terbilang', label: 'Tulisan Terbilang', group: 'Jumlah & Total', hint: 'Baris kalimat terbilang rupiah.' },
  { key: 'signatoryHeader', label: 'Judul Tanda Tangan', group: 'Tanda Tangan', hint: 'Yang Menerima, Petugas Kolekto 1/2, Dibenarkan Oleh.' },
  { key: 'signatoryName', label: 'Nama Penandatangan', group: 'Tanda Tangan', hint: 'Nama lengkap penandatangan (Halaman 3).' },
  { key: 'signatoryRole', label: 'Jabatan Penandatangan', group: 'Tanda Tangan', hint: 'Jabatan seperti Sekertaris BPMJ, Ketua BPMJ.' },
];

export const RECEIPT_ELEMENT_META: ElementMeta<ReceiptElementKey>[] = [
  { key: 'all', label: 'Seluruh Bukti (Global / Opsional)', group: 'Umum (Global)', hint: 'Gaya dasar global — hanya memengaruhi elemen yang belum diatur khusus.' },
  { key: 'title', label: 'Baris 1: BUKTI TANDA TERIMA', group: 'Kop & Judul', hint: 'Hanya memengaruhi judul baris 1.' },
  { key: 'subtitle1', label: 'Baris 2: PERSEMBAHAN KEBAKTIAN MINGGU', group: 'Kop & Judul', hint: 'Hanya memengaruhi judul baris 2.' },
  { key: 'subtitle2', label: 'Baris 3: JEMAAT BNKP DIMA MUZOI', group: 'Kop & Judul', hint: 'Hanya memengaruhi judul baris 3.' },
  { key: 'labelReceivedFrom', label: 'Label "Sudah diterima dari"', group: 'Isi Bukti', hint: 'Hanya label baris 1.' },
  { key: 'valueReceivedFrom', label: 'Isi Baris Sudah diterima dari', group: 'Isi Bukti', hint: 'Hanya tulisan/titik-titik pada baris 1.' },
  { key: 'amountLabel', label: 'Label "Sejumlah uang"', group: 'Isi Bukti', hint: 'Hanya label baris 2.' },
  { key: 'amountValue', label: 'Isi Baris Sejumlah uang', group: 'Isi Bukti', hint: 'Hanya nominal/titik-titik pada baris 2.' },
  { key: 'labelPurpose', label: 'Label "Untuk pembayaran"', group: 'Isi Bukti', hint: 'Hanya label baris 3.' },
  { key: 'valuePurpose', label: 'Isi Baris Untuk pembayaran', group: 'Isi Bukti', hint: 'Hanya uraian/titik-titik pada baris 3.' },
  { key: 'terbilang', label: 'Baris "Terbilang : Rp..."', group: 'Terbilang & Keterangan', hint: 'Hanya baris Terbilang beserta nominal huruf.' },
  { key: 'terbilangParen', label: 'Baris Keterangan "(........)"', group: 'Terbilang & Keterangan', hint: 'Hanya ruang keterangan dalam tanda kurung.' },
  { key: 'placeDate', label: 'Tempat, Tanggal & Tahun', group: 'Tempat & Tanggal', hint: 'Contoh: Dima Muzoi, .............. 2027.' },
  { key: 'sig1Header', label: 'TTD Kolom 1 — Judul (Mengetahui)', group: 'TTD Kolom 1 (Kiri)', hint: 'Hanya judul tanda tangan kolom kiri.' },
  { key: 'sig1Name', label: 'TTD Kolom 1 — Nama (KHRISTIAN LASE)', group: 'TTD Kolom 1 (Kiri)', hint: 'Hanya nama penandatangan kolom kiri.' },
  { key: 'sig1Role', label: 'TTD Kolom 1 — Jabatan (Ketua BPMJ)', group: 'TTD Kolom 1 (Kiri)', hint: 'Hanya jabatan kolom kiri.' },
  { key: 'sig2Header', label: 'TTD Kolom 2 — Judul (Yang Menerima)', group: 'TTD Kolom 2 (Tengah)', hint: 'Hanya judul tanda tangan kolom tengah.' },
  { key: 'sig2Name', label: 'TTD Kolom 2 — Nama (ADIELI ZALUKHU)', group: 'TTD Kolom 2 (Tengah)', hint: 'Hanya nama penandatangan kolom tengah.' },
  { key: 'sig2Role', label: 'TTD Kolom 2 — Jabatan (Bendahara Jemaat)', group: 'TTD Kolom 2 (Tengah)', hint: 'Hanya jabatan kolom tengah.' },
  { key: 'sig3Header', label: 'TTD Kolom 3 — Judul (Yang Menyetor)', group: 'TTD Kolom 3 (Kanan)', hint: 'Hanya judul tanda tangan kolom kanan.' },
  { key: 'sig3Name', label: 'TTD Kolom 3 — Nama (ALIRAN BERKAT LASE)', group: 'TTD Kolom 3 (Kanan)', hint: 'Hanya nama penandatangan kolom kanan.' },
  { key: 'sig3Role', label: 'TTD Kolom 3 — Jabatan (Sekretaris BPMJ)', group: 'TTD Kolom 3 (Kanan)', hint: 'Hanya jabatan kolom kanan.' },
  { key: 'signatoryHeader', label: 'Semua Judul Tanda Tangan (Global TTD)', group: 'Tanda Tangan (Umum)', hint: 'Gaya bawaan untuk semua judul TTD jika kolom 1–3 belum diatur khusus.' },
  { key: 'signatoryName', label: 'Semua Nama Tanda Tangan (Global TTD)', group: 'Tanda Tangan (Umum)', hint: 'Gaya bawaan untuk semua nama TTD jika kolom 1–3 belum diatur khusus.' },
  { key: 'signatoryRole', label: 'Semua Jabatan Tanda Tangan (Global TTD)', group: 'Tanda Tangan (Umum)', hint: 'Gaya bawaan untuk semua jabatan TTD jika kolom 1–3 belum diatur khusus.' },
  { key: 'footerNote', label: 'Catatan Kaki Tambahan (Opsional)', group: 'Tambahan', hint: 'Hanya catatan tambahan opsional di bawah tanda tangan.' },
  { key: 'receiptNumber', label: 'Nomor Bukti (Opsional)', group: 'Tambahan', hint: 'Tampil bila opsi meta tambahan diaktifkan.' },
  { key: 'closingText', label: 'Kalimat Penutup (Opsional)', group: 'Tambahan', hint: 'Hanya kalimat penutup tambahan.' },
];
