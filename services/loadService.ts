
import { jsPDF } from 'jspdf';
import { 
  Load, 
  LoadStatus, 
  ShippingType, 
  ClientType, 
  MovementType, 
  PaymentType 
} from '../types';
import { COMPANY_ADDRESS } from './settingsService';

let loads: Load[] = [
  {
    id: '0',
    portCode: 'GSL-25-000',
    date: new Date().toISOString(),
    shippingType: ShippingType.CIF,
    destinationCity: 'Guarapuava',
    destinationUF: 'PR',
    carrier: 'Expresso Rápido Sul',
    client: 'Gesla Isolamentos Matriz',
    clientType: ClientType.CONTRIBUTOR,
    items: [{ id: 'i0', code: 'PRD001', description: 'Isolantes Térmicos Premium', quantity: 100, unit: 'UN' }],
    movementType: MovementType.SALE,
    hasDifal: false,
    canComplement: false,
    paymentType: PaymentType.BILLED,
    paymentTerm: '30 dias',
    status: LoadStatus.TRANSIT,
    updatedAt: new Date().toISOString()
  }
];

export const loadService = {
  getLoads: () => [...loads],
  
  getLoadById: (id: string) => loads.find(l => l.id === id),
  
  generatePortCode: () => {
    const year = new Date().getFullYear().toString().slice(-2);
    const sequence = (loads.length + 1).toString().padStart(3, '0');
    return `GSL-${year}-${sequence}`;
  },

  calculateStatus: (load: Partial<Load>): LoadStatus => {
    if (load.status) return load.status as LoadStatus;
    return LoadStatus.TRANSIT;
  },

  exportToExcel: (period: 'today' | 'week' | 'month' | 'custom', customRange?: { start: string, end: string }) => {
    const now = new Date();
    let filtered = [...loads];

    if (period === 'today') {
      const startOfDay = new Date(now.setHours(0, 0, 0, 0));
      const endOfDay = new Date(now.setHours(23, 59, 59, 999));
      filtered = loads.filter(l => {
        const d = new Date(l.date);
        return d >= startOfDay && d <= endOfDay;
      });
    } else if (period === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      filtered = loads.filter(l => new Date(l.date) >= weekAgo);
    } else if (period === 'month') {
      filtered = loads.filter(l => {
        const d = new Date(l.date);
        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
      });
    } else if (period === 'custom' && customRange) {
      const startDate = new Date(customRange.start + 'T00:00:00');
      const endDate = new Date(customRange.end + 'T23:59:59');
      filtered = loads.filter(l => {
        const d = new Date(l.date);
        return d >= startDate && d <= endDate;
      });
    }

    if (filtered.length === 0) {
      alert('Nenhuma carga encontrada no período selecionado.');
      return;
    }

    const headers = [
      'ID Portaria', 'Data Emissao', 'Cliente', 'CNPJ/CPF', 'Tipo Cliente',
      'Destino', 'UF', 'Frete', 'Movimentacao', 'DIFAL %', 'Status', 'Qtd Itens'
    ];

    const rows = filtered.map(l => [
      l.portCode,
      new Date(l.date).toLocaleDateString('pt-BR'),
      l.client,
      l.cnpjCpf || 'N/A',
      l.clientType,
      l.destinationCity,
      l.destinationUF,
      l.shippingType,
      l.movementType,
      l.hasDifal ? `${l.difalPercent}%` : 'N/A',
      l.status,
      l.items.length
    ]);

    let csvContent = "\ufeff" + headers.join(";") + "\n" 
      + rows.map(e => e.join(";")).join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `RELATORIO_GESLA_${period.toUpperCase()}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  },

  downloadAttachment: async (filename: string, type: 'DIFAL' | 'COMPROVANTE', loadCode?: string) => {
    const doc = new jsPDF();
    const primaryColor = [10, 17, 40]; // Navy
    const accentColor = [206, 17, 38]; // Red
    
    // Header
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("GESLA ISOLAMENTOS", 15, 20);
    
    doc.setFontSize(8);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text(`DOC: ${type} • VINCULADO AO MANIFESTO ${loadCode || 'N/A'}`, 15, 26);

    doc.setTextColor(200, 200, 200);
    doc.text("Documento Fiscal Digital - Autenticação por LogiControl Pro", 15, 33);

    // Body
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFontSize(14);
    doc.text(`Documento: ${type === 'DIFAL' ? 'Guia GNRE / DIFAL' : 'Comprovante de Pagamento'}`, 15, 60);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Arquivo Original: ${filename}`, 15, 70);
    doc.text(`Data do Vínculo: ${new Date().toLocaleString('pt-BR')}`, 15, 76);
    
    doc.setDrawColor(240, 240, 240);
    doc.line(15, 85, 195, 85);

    doc.setFontSize(9);
    doc.text("CONTEÚDO DO DOCUMENTO:", 15, 95);
    doc.setFillColor(248, 250, 252);
    doc.rect(15, 100, 180, 80, 'F');
    
    doc.setTextColor(100, 116, 139);
    doc.text("[ Simulação de Conteúdo Fiscal ]", 105, 140, { align: 'center' });
    doc.text("Este documento representa o anexo vinculado eletronicamente no sistema.", 105, 146, { align: 'center' });

    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(0, 280, 210, 17, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(7);
    doc.text("Gesla Isolamentos • LogiControl v2.6 • Autenticação Fiscal Unificada", 105, 290, { align: 'center' });

    doc.save(filename);
  },

  downloadManifest: async (load: Load) => {
    const doc = new jsPDF();
    const width = doc.internal.pageSize.getWidth();
    const height = doc.internal.pageSize.getHeight();
    const margin = 15;

    // Palette Definition matching App Theme
    const colors = {
      navy: [10, 17, 40],
      red: [206, 17, 38],
      white: [255, 255, 255],
      slateDark: [30, 41, 59],
      slateMedium: [71, 85, 105],
      slateLight: [241, 245, 249]
    };

    // Helper: Draw Section Header
    const drawSectionHeader = (y: number, title: string) => {
      doc.setFillColor(colors.navy[0], colors.navy[1], colors.navy[2]);
      doc.rect(margin, y, width - (margin * 2), 9, 'F');
      
      doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text(title.toUpperCase(), margin + 4, y + 6);
    };

    // Helper: Draw Data Block
    const drawData = (x: number, y: number, label: string, value: string, mono = false) => {
      doc.setTextColor(colors.slateMedium[0], colors.slateMedium[1], colors.slateMedium[2]);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7);
      doc.text(label.toUpperCase(), x, y);
      
      doc.setTextColor(colors.slateDark[0], colors.slateDark[1], colors.slateDark[2]);
      doc.setFont(mono ? "courier" : "helvetica", "bold");
      doc.setFontSize(10);
      doc.text(value || "-", x, y + 5);
    };

    // --- HEADER ---
    doc.setFillColor(colors.navy[0], colors.navy[1], colors.navy[2]);
    doc.rect(0, 0, width, 55, 'F');

    // Logo & Brand
    doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text("GESLA", margin, 22);
    
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text("LOGÍSTICA & ISOLAMENTOS", margin, 29);
    doc.setDrawColor(colors.red[0], colors.red[1], colors.red[2]);
    doc.setLineWidth(0.5);
    doc.line(margin, 34, margin + 40, 34);

    doc.setTextColor(203, 213, 225); // Slate 300
    doc.setFontSize(8);
    doc.text(COMPANY_ADDRESS || "Guarapuava - PR", margin, 42);

    // Protocol Box (Right)
    doc.setFillColor(colors.white[0], colors.white[1], colors.white[2]);
    doc.roundedRect(width - margin - 75, 12, 75, 30, 2, 2, 'F');
    
    doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
    doc.setFontSize(8);
    doc.setFont("helvetica", "bold");
    doc.text("MANIFESTO DE CARGA", width - margin - 70, 20);
    
    doc.setTextColor(colors.red[0], colors.red[1], colors.red[2]);
    doc.setFontSize(18);
    doc.setFont("courier", "bold");
    doc.text(load.portCode, width - margin - 70, 30);
    
    doc.setTextColor(colors.slateMedium[0], colors.slateMedium[1], colors.slateMedium[2]);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7);
    doc.text(`EMISSÃO: ${new Date(load.date).toLocaleDateString('pt-BR')} ${new Date(load.date).toLocaleTimeString('pt-BR')}`, width - margin - 70, 37);

    // Red Accent Strip
    doc.setFillColor(colors.red[0], colors.red[1], colors.red[2]);
    doc.rect(0, 55, width, 2, 'F');

    let cursorY = 75;

    // --- 01. DETALHES OPERACIONAIS ---
    drawSectionHeader(cursorY, "01. Dados da Operação & Destinatário");
    cursorY += 16;

    // Row 1
    drawData(margin, cursorY, "Cliente / Destinatário", load.client);
    drawData(width / 2, cursorY, "CNPJ / CPF", load.cnpjCpf || "NÃO INFORMADO", true);
    cursorY += 14;

    // Row 2
    drawData(margin, cursorY, "Cidade de Destino", `${load.destinationCity} / ${load.destinationUF}`);
    drawData(width / 2, cursorY, "Classificação Fiscal", load.clientType);
    cursorY += 14;

    // Row 3
    drawData(margin, cursorY, "Transportadora", load.carrier || "RETIRA PRÓPRIO");
    drawData(width / 2, cursorY, "Modalidade de Frete", load.shippingType);
    cursorY += 22;

    // --- 02. ROMANEIO ---
    drawSectionHeader(cursorY, "02. Romaneio de Carga (Packing List)");
    cursorY += 10;

    // Table Headers
    doc.setFillColor(colors.slateLight[0], colors.slateLight[1], colors.slateLight[2]);
    doc.rect(margin, cursorY, width - (margin * 2), 8, 'F');
    
    doc.setTextColor(colors.navy[0], colors.navy[1], colors.navy[2]);
    doc.setFontSize(7);
    doc.setFont("helvetica", "bold");
    
    const cols = { sku: margin + 5, desc: margin + 45, qty: width - margin - 35, unit: width - margin - 15 };
    
    doc.text("CÓDIGO SKU", cols.sku, cursorY + 5);
    doc.text("DESCRIÇÃO TÉCNICA", cols.desc, cursorY + 5);
    doc.text("QTD", cols.qty, cursorY + 5, { align: 'center' });
    doc.text("UN", cols.unit, cursorY + 5, { align: 'center' });
    
    cursorY += 10;

    // Table Content
    load.items.forEach((item, i) => {
        // Page break check
        if (cursorY > height - 60) {
            doc.addPage();
            cursorY = 20;
            // Simplified header for new pages
            doc.setFillColor(colors.navy[0], colors.navy[1], colors.navy[2]);
            doc.rect(margin, cursorY, width - (margin * 2), 2, 'F');
            cursorY += 10;
        }

        if (i % 2 !== 0) {
            doc.setFillColor(colors.slateLight[0], colors.slateLight[1], colors.slateLight[2]);
            doc.rect(margin, cursorY - 3, width - (margin * 2), 7, 'F');
        }

        doc.setTextColor(colors.slateDark[0], colors.slateDark[1], colors.slateDark[2]);
        doc.setFont("courier", "bold");
        doc.setFontSize(9);
        doc.text(item.code, cols.sku, cursorY + 1);
        
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9);
        doc.text(item.description.substring(0, 55), cols.desc, cursorY + 1);
        
        doc.setFont("helvetica", "bold");
        doc.text(item.quantity.toString(), cols.qty, cursorY + 1, { align: 'center' });
        
        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.text(item.unit, cols.unit, cursorY + 1, { align: 'center' });

        cursorY += 7;
    });

    cursorY += 12;

    // --- 03. FINANCEIRO ---
    if (cursorY > height - 80) doc.addPage();
    
    drawSectionHeader(cursorY, "03. Controle Financeiro & Fiscal");
    cursorY += 16;

    // Finance Box
    doc.setDrawColor(226, 232, 240); // Slate 200
    doc.setLineWidth(0.5);
    doc.roundedRect(margin, cursorY - 4, width - (margin * 2), 28, 2, 2);

    drawData(margin + 6, cursorY + 4, "Condição de Pagamento", load.paymentType);
    drawData(margin + 80, cursorY + 4, "Vencimento Acordado", load.paymentTerm || "N/A");
    
    drawData(margin + 6, cursorY + 16, "Incidência de DIFAL", load.hasDifal ? `SIM (${load.difalPercent}%)` : "NÃO");
    
    // Status Badge Simulation
    const statusColor = load.status === LoadStatus.BILLED || load.status === LoadStatus.DISPATCHED ? colors.navy : [202, 138, 4];
    doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(`STATUS: ${load.status.toUpperCase()}`, width - margin - 6, cursorY + 4, { align: 'right' });

    // --- FOOTER SIGNATURES ---
    const footerY = height - 40;
    doc.setDrawColor(colors.slateMedium[0], colors.slateMedium[1], colors.slateMedium[2]);
    doc.setLineWidth(0.5);

    // Signature Lines
    doc.line(margin, footerY, margin + 70, footerY);
    doc.line(width - margin - 70, footerY, width - margin, footerY);

    doc.setFontSize(6);
    doc.setTextColor(colors.slateMedium[0], colors.slateMedium[1], colors.slateMedium[2]);
    doc.text("ASSINATURA CONFERENTE GESLA", margin, footerY + 4);
    doc.text("ASSINATURA MOTORISTA / RESPONSÁVEL", width - margin - 70, footerY + 4);

    // Bottom Strip
    doc.setFillColor(colors.navy[0], colors.navy[1], colors.navy[2]);
    doc.rect(0, height - 15, width, 15, 'F');
    doc.setTextColor(colors.white[0], colors.white[1], colors.white[2]);
    doc.setFontSize(7);
    doc.text("LOGICONTROL PRO • SISTEMA DE GESTÃO INTEGRADA GESLA", width / 2, height - 9, { align: 'center' });
    doc.setTextColor(148, 163, 184); // Slate 400
    doc.setFontSize(6);
    doc.text("Documento conferido digitalmente. A validade fiscal depende dos anexos XML/NFe.", width / 2, height - 5, { align: 'center' });

    doc.save(`MANIFESTO_GESLA_${load.portCode}.pdf`);
  },

  saveLoad: async (loadData: Partial<Load>) => {
    const isNew = !loadData.id;
    const status = loadService.calculateStatus(loadData);
    
    let savedLoad: Load;
    if (isNew) {
      savedLoad = {
        ...loadData as Load,
        id: Math.random().toString(36).substr(2, 9),
        portCode: loadService.generatePortCode(),
        date: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status
      };
      loads = [savedLoad, ...loads];
    } else {
      loads = loads.map(l => l.id === loadData.id ? { ...l, ...loadData, updatedAt: new Date().toISOString() } : l);
      savedLoad = loads.find(l => l.id === loadData.id)!;
    }

    await loadService.downloadManifest(savedLoad);
    return savedLoad;
  },

  deleteLoad: (id: string) => {
    loads = loads.filter(l => l.id !== id);
  },

  updateStatus: (id: string, status: LoadStatus) => {
    loads = loads.map(l => l.id === id ? { ...l, status, updatedAt: new Date().toISOString() } : l);
  }
};
