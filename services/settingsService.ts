
import { SystemSettings, ShippingType } from '../types';

const STORAGE_KEY = 'gesla_settings_v3';

const defaultSettings: SystemSettings = {
  companyName: 'Gesla Isolamentos',
  companyCnpj: '35.691.397/0001-90',
  portCodePrefix: 'GSL',
  defaultShippingType: ShippingType.FOB,
  autoArchiveDays: 30,
  difalRates: {
    'AC': 12, 'AL': 12, 'AP': 11, 'AM': 13, 'BA': 13.5, 'CE': 13, 'DF': 11, 'ES': 10, 'GO': 10, 'MA': 15, 'MT': 10, 'MS': 10, 'MG': 6, 'PA': 12, 'PB': 13, 'PR': 0, 'PE': 13.5, 'PI': 14, 'RJ': 10, 'RN': 13, 'RS': 6, 'RO': 10.5, 'RR': 13, 'SC': 5, 'SP': 6, 'SE': 15, 'TO': 13
  },
  erpWebhookUrl: 'https://api.gesla.com.br/v1/webhook',
  apiKey: 'ak_gesla_35691397000190_prod_2026',
  notificationEmail: 'logistica@geslaisolamentos.com',
  darkMode: false,
  requirePaymentProof: true,
  requireDifalGuide: true,
  notifyOnBilled: true,
  notifyOnCancelled: true,
  lockBilledLoads: true,
  autoDispatchAfterBilling: false
};

export const COMPANY_ADDRESS = "Estrada do Rocio, 777, Guarapuava - PR";
export const COMPANY_CITY = "Guarapuava - PR";

export const settingsService = {
  getSettings: (): SystemSettings => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : defaultSettings;
  },

  saveSettings: (settings: SystemSettings) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    window.dispatchEvent(new Event('settingsChanged'));
    return settings;
  },

  resetToDefault: () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSettings));
    window.dispatchEvent(new Event('settingsChanged'));
    return defaultSettings;
  }
};
