export type ImportedDataTable = { name: string; columns: string[]; rows: string[][] };

function csvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '"') {
      if (quoted && text[i + 1] === '"') { cell += '"'; i++; }
      else quoted = !quoted;
    } else if (!quoted && (char === ',' || char === '\n' || char === '\r')) {
      row.push(cell);
      cell = '';
      if (char !== ',') {
        rows.push(row);
        row = [];
        if (char === '\r' && text[i + 1] === '\n') i++;
      }
    } else cell += char;
  }
  if (quoted) throw new Error('CSV 引号未闭合');
  if (row.length || cell) rows.push([...row, cell]);
  return rows.filter((cells) => cells.some((value) => value.trim()));
}

function cellText(value: unknown): string {
  if (value == null) return '';
  if (value instanceof Date) return value.toISOString();
  if (typeof value === 'object') {
    if ('result' in value && value.result != null) return String(value.result);
    if ('text' in value && value.text != null) return String(value.text);
    if ('richText' in value && Array.isArray(value.richText)) return value.richText.map((part) => part.text || '').join('');
    return '';
  }
  return String(value);
}

export async function parseDataTableFile(file: File): Promise<ImportedDataTable> {
  const name = file.name.replace(/\.(csv|xlsx)$/i, '').trim() || 'imported_table';
  let rows: string[][];
  if (/\.csv$/i.test(file.name)) {
    rows = csvRows((await file.text()).replace(/^\uFEFF/, ''));
  } else if (/\.xlsx$/i.test(file.name)) {
    const ExcelJS = await import('exceljs');
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(new Uint8Array(await file.arrayBuffer()) as unknown as Parameters<typeof workbook.xlsx.load>[0]);
    const sheet = workbook.worksheets.find((item) => item.actualRowCount > 0);
    if (!sheet) throw new Error('Excel 工作簿没有可导入的数据');
    rows = [];
    sheet.eachRow((row) => {
      const cells: string[] = [];
      for (let i = 1; i <= sheet.columnCount; i++) cells.push(cellText(row.getCell(i).value));
      if (cells.some((value) => value.trim())) rows.push(cells);
    });
  } else throw new Error('请选择 .csv 或 .xlsx 数据表');
  if (!rows.length || !rows[0].some((value) => value.trim())) throw new Error('数据表需要包含表头');
  const used = new Set<string>();
  const columns = rows[0].map((value, index) => {
    const base = value.trim() || `column_${index + 1}`;
    let label = base;
    let suffix = 2;
    while (used.has(label)) label = `${base}_${suffix++}`;
    used.add(label);
    return label;
  });
  return { name, columns, rows: rows.slice(1).map((row) => columns.map((_, i) => row[i] ?? '')) };
}
