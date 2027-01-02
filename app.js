(() => {
  'use strict';

  const STORAGE_KEY = 'hisab_kitab_data_v1';

  const DEFAULT_FIREBASE_CONFIG = JSON.stringify({
    apiKey: 'AIzaSyAst9yD0AUNFD1uNEzHFPmAlDAn-MZcmWw',
    authDomain: 'hisab-kitab-70726.firebaseapp.com',
    projectId: 'hisab-kitab-70726',
    storageBucket: 'hisab-kitab-70726.firebasestorage.app',
    messagingSenderId: '777646917613',
    appId: '1:777646917613:web:b273328c877de649ac89e4',
    measurementId: 'G-5T4ED28YGX'
  });

  const CURRENCIES = {
    PKR: { symbol: 'Rs', locale: 'en-PK' },
    AED: { symbol: 'AED', locale: 'en-AE' }
  };

  const CATEGORIES = {
    income: [
      { id: 'salary', icon: '💼', en: 'Salary', ur: 'تنخواہ' },
      { id: 'business', icon: '🏪', en: 'Business', ur: 'کاروبار' },
      { id: 'shop', icon: '🧾', en: 'Sales / Shop', ur: 'دکان / سیلز' },
      { id: 'visa_income', icon: '🛂', en: 'Visa Income', ur: 'ویزا آمدنی' },
      { id: 'room_income', icon: '🏠', en: 'Room / Rent Income', ur: 'روم / کرایہ آمدنی' },
      { id: 'profit_income', icon: '📈', en: 'Profit Income', ur: 'منافع / پرافٹ' },
      { id: 'extra_income', icon: '✨', en: 'Extra Income', ur: 'ایکسٹرا آمدنی' },
      { id: 'other_income', icon: '💵', en: 'Other Income', ur: 'ادر انکم' },
      { id: 'main_other', icon: '💰', en: 'Main Income', ur: 'بنیادی آمدنی' }
    ],
    outsource: [
      { id: 'freelance', icon: '💻', en: 'Outsource / Freelance', ur: 'آؤٹ سورس / فری لانس' },
      { id: 'commission', icon: '🤝', en: 'Commission / Bonus', ur: 'کمیشن / بونس' },
      { id: 'rent', icon: '🏠', en: 'Rent / Profit', ur: 'کرایہ / منافع' },
      { id: 'gift', icon: '🎁', en: 'Other Income / Gift', ur: 'ادر انکم / تحفہ' },
      { id: 'udhaar_received', icon: '✅', en: 'Udhaar Received', ur: 'ادھار وصولی' },
      { id: 'udhaar_taken', icon: '📥', en: 'Udhaar Borrowed', ur: 'ادھار لیا' }
    ],
    expense: [
      { id: 'food', icon: '🍽️', en: 'Food & Tea', ur: 'کھانا پینا' },
      { id: 'groceries', icon: '🛒', en: 'Groceries / Ration', ur: 'راشن / سودا سلف' },
      { id: 'transport', icon: '⛽', en: 'Fuel & Transport', ur: 'پٹرول / سفر' },
      { id: 'bills', icon: '💡', en: 'Bills & Recharge', ur: 'بل / لوڈ' },
      { id: 'family', icon: '🏡', en: 'Home & Family', ur: 'گھر کے اخراجات' },
      { id: 'health', icon: '💊', en: 'Medical / Health', ur: 'علاج / دوائی' },
      { id: 'shopping', icon: '🛍️', en: 'Shopping', ur: 'خریداری' },
      { id: 'udhaar_given', icon: '📤', en: 'Udhaar Given', ur: 'ادھار دیا' },
      { id: 'udhaar_repaid', icon: '✔️', en: 'Udhaar Repaid', ur: 'ادھار واپسی' },
      { id: 'exp_other', icon: '📝', en: 'Other Expense', ur: 'دیگر اخراجات' }
    ]
  };

  const I18N = {
    en: {
      appTitle: 'Hisab Kitab',
      appSubtitle: 'by Faizan · PKR & AED',
      cloudSyncTitle: 'Cloud Account & Sync',
      install: 'Install',
      remainingBalance: 'Remaining Balance',
      combinedApprox: 'Combined Total',
      netAfterUdhaar: 'Net (with Udhaar)',
      todayExpense: "Today's Expense",
      totalIncome: 'Total Income',
      totalExpenses: 'Total Expenses',
      udhaarLena: 'Udhaar Lena Hai',
      udhaarDena: 'Udhaar Dena Hai',
      toReceive: 'To Receive',
      toPay: 'To Pay',
      addIncome: 'Income',
      addOutsource: 'Outsource',
      addExpense: 'Expense',
      addUdhaar: 'Udhaar',
      recentActivity: 'Recent Activity',
      viewAll: 'View All',
      searchPlaceholder: 'Search note, category, PKR/AED...',
      filterAll: 'All',
      filterToday: 'Today',
      filterIncome: 'Main Income',
      filterOutsource: 'Outsource / Other',
      filterExpense: 'Expenses',
      inflow: 'In',
      outflow: 'Out',
      net: 'Net',
      addLenaBtn: '+ Lena Hai (Receivable)',
      addDenaBtn: '+ Dena Hai (Payable)',
      uFilterOpen: 'Pending',
      uFilterSettled: 'Settled',
      incomeSources: 'Income Breakdown',
      expenseBreakdown: 'Expense by Category',
      settings: 'Settings & Backup',
      defaultCurrency: 'Default Entry Currency',
      exchangeRate: '1 AED in PKR',
      exportDriveTitle: 'Excel / Google Sheet Backup',
      backupDrive: '☁️ JSON Backup',
      editHistoryTitle: '🕒 Edit History',
      clearLog: 'Clear',
      noAuditYet: 'No edit history recorded yet.',
      importCsv: '📥 Import Sheet (CSV)',
      sampleCsv: '📄 Sample Format',
      exportCsv: '📊 Backup Full Sheet (Excel / Drive)',
      backupJson: 'Backup Data (JSON)',
      restoreJson: 'Restore Backup',
      clearAllData: 'Clear All Data',
      navHome: 'Home',
      navLedger: 'Ledger',
      navUdhaar: 'Udhaar',
      navKhatas: 'Khatas',
      navReports: 'Reports',
      khatasTitle: 'Separate Khatas & Sheets',
      newKhata: '+ New Khata',
      newKhataTitle: 'New Khata / Project Sheet',
      khataName: 'Khata Name',
      kKamaya: 'Kamaya (+)',
      kLaga: 'Laga (-)',
      kBacha: 'Bacha (Net)',
      addKamaya: '+ Kamaya (In)',
      addLaga: '- Laga (Out)',
      shareSheet: '📤 Share Sheet',
      exportThisCsv: '📄 Export CSV',
      itemRemarks: 'Item / Remarks',
      itemTitle: 'Item / Title',
      remarksLabel: 'Remarks (Optional)',
      addTransaction: 'Add Transaction',
      editTransaction: 'Edit Transaction',
      typeExpense: 'Expense',
      typeIncome: 'Income',
      typeOutsource: 'Outsource / Other',
      amount: 'Amount',
      category: 'Category',
      date: 'Date',
      note: 'Note / Details',
      notePlaceholder: 'e.g. Lunch, Freelance project...',
      save: 'Save',
      addUdhaarEntry: 'Add Udhaar',
      editUdhaarEntry: 'Edit Udhaar',
      addMoreUdhaarTitle: '➕ Add More Udhaar',
      extraAmount: 'Extra Amount to Add',
      addMoreBtn: '+ More',
      remindBtn: '📤 Remind',
      searchUdhaarPlaceholder: 'Search person or note...',
      personName: 'Person Name',
      personPlaceholder: 'e.g. Ali, Bilal...',
      udhaarNotePlaceholder: 'Optional phone or note...',
      affectCashOnCreate: 'Also record in cash balance now',
      recordPayment: 'Record Payment',
      affectCashOnSettle: 'Update my cash balance automatically',
      confirmPayment: 'Confirm',
      outsourceSub: 'Outsource/Other',
      entries: 'entries',
      noTransactions: 'No transactions yet. Tap + to add PKR or AED income/expense.',
      noMatching: 'No matching entries found.',
      noUdhaar: 'No udhaar entries in this list.',
      noDataYet: 'No data to display yet.',
      edit: 'Edit',
      del: 'Delete',
      partialPay: 'Pay / Receive',
      markSettled: 'Settle Full',
      settledLabel: 'Settled',
      remainingLabel: 'Remaining',
      totalLabel: 'Total',
      savedToast: 'Saved successfully',
      deletedToast: 'Entry deleted',
      settledToast: 'Payment recorded',
      backupToast: 'Backup downloaded',
      csvToast: 'CSV exported',
      restoredToast: 'Backup restored successfully',
      invalidBackup: 'Invalid backup file',
      csvImportedToast: 'entries imported from sheet!',
      csvNoRows: 'No valid rows found in CSV file',
      confirmDelete: 'Delete this entry?',
      confirmClear: 'Clear ALL ledger and udhaar data? This cannot be undone.',
      clearedToast: 'All data cleared',
      mainIncomeLabel: 'Main Income',
      outsourceIncomeLabel: 'Outsource / Other Income'
    },
    ur: {
      appTitle: 'حساب کتاب',
      appSubtitle: 'by Faizan · PKR اور AED',
      cloudSyncTitle: 'کلاؤڈ اکاؤنٹ اور سنک',
      install: 'انسٹال',
      remainingBalance: 'باقی رقم (بچت)',
      combinedApprox: 'مجموعی مالیت',
      netAfterUdhaar: 'خالص حساب (ادھار سمیت)',
      todayExpense: 'آج کا خرچ',
      totalIncome: 'کل آمدنی',
      totalExpenses: 'کل اخراجات',
      udhaarLena: 'ادھار لینا ہے',
      udhaarDena: 'ادھار دینا ہے',
      toReceive: 'وصول کرنا ہے',
      toPay: 'ادا کرنا ہے',
      addIncome: 'آمدنی',
      addOutsource: 'آؤٹ سورس',
      addExpense: 'خرچ',
      addUdhaar: 'ادھار',
      recentActivity: 'حالیہ اندراجات',
      viewAll: 'سب دیکھیں',
      searchPlaceholder: 'نوٹ، کیٹیگری یا PKR/AED تلاش کریں...',
      filterAll: 'سب',
      filterToday: 'آج',
      filterIncome: 'بنیادی آمدنی',
      filterOutsource: 'آؤٹ سورس / ادر',
      filterExpense: 'اخراجات',
      inflow: 'آئے',
      outflow: 'گئے',
      net: 'بچت',
      addLenaBtn: '+ لینا ہے (وصولی)',
      addDenaBtn: '+ دینا ہے (ادائیگی)',
      uFilterOpen: 'باقی',
      uFilterSettled: 'مکمل',
      incomeSources: 'آمدنی کی تفصیل',
      expenseBreakdown: 'اخراجات کی تفصیل',
      settings: 'سیٹنگز اور بیک اپ',
      defaultCurrency: 'بنیادی کرنسی (نئے اندراج کے لیے)',
      exchangeRate: '1 AED برابر PKR',
      exportDriveTitle: 'Excel / گوگل شیٹ بیک اپ',
      backupDrive: '☁️ JSON بیک اپ',
      editHistoryTitle: '🕒 ایڈٹ ہسٹری',
      clearLog: 'صاف کریں',
      noAuditYet: 'ابھی کوئی ایڈٹ ہسٹری موجود نہیں۔',
      importCsv: '📥 شیٹ امپورٹ (CSV)',
      sampleCsv: '📄 نمونہ فارمیٹ',
      exportCsv: '📊 مکمل شیٹ بیک اپ (Excel / Drive)',
      backupJson: 'بیک اپ محفوظ کریں',
      restoreJson: 'بیک اپ بحال کریں',
      clearAllData: 'سارا ڈیٹا صاف کریں',
      navHome: 'ہوم',
      navLedger: 'لیجر',
      navUdhaar: 'ادھار',
      navKhatas: 'کھاتے',
      navReports: 'رپورٹ',
      khatasTitle: 'الگ الگ کھاتے اور شیٹس',
      newKhata: '+ نیا کھاتہ',
      newKhataTitle: 'نیا کھاتہ / پروجیکٹ شیٹ',
      khataName: 'کھاتے کا نام',
      kKamaya: 'کمایا (+)',
      kLaga: 'لگا (-)',
      kBacha: 'بچت (Net)',
      addKamaya: '+ کمایا (آمدن)',
      addLaga: '- لگا (خرچ)',
      shareSheet: '📤 شیٹ شیئر کریں',
      exportThisCsv: '📄 CSV بنائیں',
      itemRemarks: 'تفصیل / آئٹم',
      itemTitle: 'آئٹم / عنوان',
      remarksLabel: 'ریمارکس (اختیاری)',
      addTransaction: 'نیا اندراج',
      editTransaction: 'اندراج تبدیل کریں',
      typeExpense: 'خرچ',
      typeIncome: 'آمدنی',
      typeOutsource: 'آؤٹ سورس / ادر',
      amount: 'رقم',
      category: 'کیٹیگری',
      date: 'تاریخ',
      note: 'تفصیل / نوٹ',
      notePlaceholder: 'مثلاً دوپہر کا کھانا، فری لانس کام...',
      save: 'محفوظ کریں',
      addUdhaarEntry: 'نیا ادھار',
      editUdhaarEntry: 'ادھار تبدیل کریں',
      addMoreUdhaarTitle: '➕ مزید ادھار شامل کریں',
      extraAmount: 'مزید رقم',
      addMoreBtn: '+ مزید',
      remindBtn: '📤 یاددہانی',
      searchUdhaarPlaceholder: 'نام یا تفصیل تلاش کریں...',
      personName: 'شخص کا نام',
      personPlaceholder: 'مثلاً علی، بلال...',
      udhaarNotePlaceholder: 'فون نمبر یا تفصیل...',
      affectCashOnCreate: 'ابھی موجودہ بیلنس میں بھی شامل کریں',
      recordPayment: 'ادائیگی / وصولی درج کریں',
      affectCashOnSettle: 'میرا کیش بیلنس خودکار اپڈیٹ کریں',
      confirmPayment: 'تصدیق کریں',
      outsourceSub: 'آؤٹ سورس/ادر',
      entries: 'اندراجات',
      noTransactions: 'ابھی کوئی اندراج نہیں۔ PKR یا AED آمدنی/خرچ شامل کرنے کے لیے + دبائیں۔',
      noMatching: 'کوئی اندراج نہیں ملا۔',
      noUdhaar: 'اس لسٹ میں کوئی ادھار موجود نہیں۔',
      noDataYet: 'ابھی دکھانے کے لیے کوئی ڈیٹا نہیں۔',
      edit: 'تبدیل',
      del: 'حذف',
      partialPay: 'قسط / رقم',
      markSettled: 'مکمل ختم',
      settledLabel: 'مکمل',
      remainingLabel: 'باقی',
      totalLabel: 'کل',
      savedToast: 'محفوظ ہو گیا',
      deletedToast: 'اندراج حذف ہو گیا',
      settledToast: 'ادائیگی درج ہو گئی',
      backupToast: 'بیک اپ ڈاؤن لوڈ ہو گیا',
      csvToast: 'CSV فائل بن گئی',
      restoredToast: 'بیک اپ بحال ہو گیا',
      invalidBackup: 'بیک اپ فائل درست نہیں',
      csvImportedToast: 'اندراجات شیٹ سے شامل ہو گئے!',
      csvNoRows: 'CSV فائل میں کوئی درست ڈیٹا نہیں ملا',
      confirmDelete: 'کیا آپ واقعی یہ اندراج حذف کرنا چاہتے ہیں؟',
      confirmClear: 'کیا آپ سارا لیجر اور ادھار ڈیٹا مٹانا چاہتے ہیں؟ یہ واپس نہیں آئے گا۔',
      clearedToast: 'سارا ڈیٹا صاف ہو گیا',
      mainIncomeLabel: 'بنیادی آمدنی',
      outsourceIncomeLabel: 'آؤٹ سورس / ادر انکم'
    }
  };

  let state = loadState();
  let activeTab = 'home';
  let tabHistory = [];
  let activeKhataId = null;
  let currentKhataEntryType = 'in';
  let currencyView = 'ALL'; // 'ALL' | 'PKR' | 'AED'
  let accCurFilter = 'ALL'; // 'ALL' | 'AED' | 'PKR'
  let udhaarCountryCur = 'ALL'; // 'ALL' | 'AED' | 'PKR'
  let currentAccCurrency = 'PKR';
  let ledgerFilter = 'all';
  let udhaarFilter = 'open';

  const DEFAULT_ACCOUNTS = [
    { id: 'acc_ei', name: 'EI Account', currency: 'AED', balance: 25901, date: '2027-01-01', remarks: 'My Payment in account' },
    { id: 'acc_nbd', name: 'NBD Account', currency: 'AED', balance: 21994, date: '2027-01-01', remarks: 'ENBD Account' },
    { id: 'acc_wal_aed', name: 'Wallet (AED)', currency: 'AED', balance: 2300, date: '2027-01-01', remarks: 'In Wallet' },
    { id: 'acc_home_aed', name: 'Home (AED)', currency: 'AED', balance: 40000, date: '2026-11-15', remarks: '40K in Home' },
    { id: 'acc_ubl_pk', name: 'Faizan UBL Account', currency: 'PKR', balance: 4000, date: '2027-01-01', remarks: 'UBL Account (PKR)' },
    { id: 'acc_hbl_pk', name: 'Faizan HBL Account', currency: 'PKR', balance: 0, date: '2027-01-01', remarks: 'HBL Account (PKR)' },
    { id: 'acc_sobia_pk', name: 'Sobia UBL Account', currency: 'PKR', balance: 0, date: '2027-01-01', remarks: 'Sobia UBL Account (PKR)' },
    { id: 'acc_wal_pk', name: 'Wallet (PKR)', currency: 'PKR', balance: 0, date: '2027-01-01', remarks: 'Wallet (PKR)' },
    { id: 'acc_home_pk', name: 'Home (PKR)', currency: 'PKR', balance: 50000, date: '2027-01-01', remarks: 'Home (PKR)' }
  ];
  let currentTxType = 'expense';
  let currentTxCurrency = state.settings.currency || 'PKR';
  let currentUdhaarType = 'receivable';
  let currentUdhaarCurrency = state.settings.currency || 'PKR';
  let deferredInstallPrompt = null;
  let toastTimer = null;

  function todayISO() {
    const d = new Date();
    const off = d.getTimezoneOffset();
    const local = new Date(d.getTime() - off * 60000);
    return local.toISOString().slice(0, 10);
  }

  function normCur(c) {
    return c === 'AED' ? 'AED' : 'PKR';
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          transactions: Array.isArray(parsed.transactions)
            ? parsed.transactions.map((x) => ({ ...x, currency: normCur(x.currency) }))
            : [],
          udhaars: Array.isArray(parsed.udhaars)
            ? parsed.udhaars.map((x) => ({ ...x, currency: normCur(x.currency) }))
            : [],
          khatas: Array.isArray(parsed.khatas) ? parsed.khatas : [],
          accounts: Array.isArray(parsed.accounts)
            ? parsed.accounts.map((a) => ({ ...a, currency: normCur(a.currency) }))
            : DEFAULT_ACCOUNTS.map((a) => ({ ...a })),
          auditLog: Array.isArray(parsed.auditLog) ? parsed.auditLog : [],
          settings: {
            lang: parsed.settings?.lang || 'en',
            currency: normCur(parsed.settings?.currency),
            aedToPkr: Number(parsed.settings?.aedToPkr) > 0 ? Number(parsed.settings.aedToPkr) : 76.5,
            theme: parsed.settings?.theme || 'dark',
            sheetWebhook: parsed.settings?.sheetWebhook || '',
            firebaseConfig: parsed.settings?.firebaseConfig || DEFAULT_FIREBASE_CONFIG
          }
        };
      }
    } catch (e) {
      console.error('Failed to load state', e);
    }
    return {
      transactions: [],
      udhaars: [],
      khatas: [],
      accounts: DEFAULT_ACCOUNTS.map((a) => ({ ...a })),
      auditLog: [],
      settings: { lang: 'en', currency: 'AED', aedToPkr: 76.5, theme: 'dark', sheetWebhook: '', firebaseConfig: DEFAULT_FIREBASE_CONFIG }
    };
  }

  let fbAuth = null;
  let fbDb = null;
  let fbUser = null;
  let fbDocUnsub = null;
  let suppressRemoteWrite = false;

  function logAudit(action, detail) {
    if (!Array.isArray(state.auditLog)) state.auditLog = [];
    const now = new Date();
    const stamp = `${now.toLocaleDateString()} ${now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    state.auditLog.unshift({
      id: 'al_' + Date.now() + '_' + Math.random().toString(36).slice(2, 4),
      time: stamp,
      action,
      detail
    });
    if (state.auditLog.length > 80) state.auditLog = state.auditLog.slice(0, 80);
  }

  function saveState() {
    try {
      state.updatedAt = Date.now();
      const serialized = JSON.stringify(state);
      localStorage.setItem(STORAGE_KEY, serialized);
      localStorage.setItem(STORAGE_KEY + '_safety', serialized);
      if (!suppressRemoteWrite && fbUser && fbDb) {
        pushStateToCloud();
      }
    } catch (e) {
      console.error('Save error:', e);
    }
  }

  function t(key) {
    const lang = state.settings.lang;
    return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  }

  function formatMoney(num, currency = 'PKR') {
    const curKey = normCur(currency);
    const cur = CURRENCIES[curKey];
    const val = Number(num) || 0;
    const sign = val < 0 ? '-' : '';
    const formatted = Math.abs(val).toLocaleString(cur.locale, {
      minimumFractionDigits: Math.abs(val) % 1 === 0 ? 0 : 2,
      maximumFractionDigits: 2
    });
    return `${sign}${cur.symbol} ${formatted}`;
  }

  function formatDual(pkrVal, aedVal) {
    if (currencyView === 'PKR') return formatMoney(pkrVal, 'PKR');
    if (currencyView === 'AED') return formatMoney(aedVal, 'AED');
    if (pkrVal === 0 && aedVal === 0) return `${formatMoney(0, 'PKR')} · ${formatMoney(0, 'AED')}`;
    const parts = [];
    if (pkrVal !== 0 || aedVal === 0) parts.push(formatMoney(pkrVal, 'PKR'));
    if (aedVal !== 0) parts.push(formatMoney(aedVal, 'AED'));
    return parts.join(' · ');
  }

  function getCategoryObj(type, catId) {
    const list = CATEGORIES[type] || [];
    return list.find((c) => c.id === catId) || { id: catId, icon: '📌', en: catId, ur: catId };
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2400);
  }

  function applyThemeAndLang() {
    const { lang, theme, currency, aedToPkr } = state.settings;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ur' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('data-theme', theme);

    document.getElementById('appTitle').textContent = t('appTitle');
    document.getElementById('appSubtitle').textContent = t('appSubtitle');
    document.getElementById('langToggle').textContent = lang === 'en' ? 'اردو' : 'EN';
    document.getElementById('themeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';
    document.getElementById('currencySelect').value = currency;
    document.getElementById('exchangeRateInput').value = aedToPkr;
    const fbc = document.getElementById('firebaseConfigInput');
    if (fbc && document.activeElement !== fbc) fbc.value = state.settings.firebaseConfig || '';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.placeholder = t(key);
    });
  }

  function emptyBucket() {
    return {
      mainIncome: 0,
      outsourceIncome: 0,
      totalIncome: 0,
      totalExpense: 0,
      todayExpense: 0,
      expenseCount: 0,
      pendingReceivable: 0,
      pendingPayable: 0,
      balance: 0,
      netWorth: 0
    };
  }

  function computeTotalsByCurrency() {
    const today = todayISO();
    const res = { PKR: emptyBucket(), AED: emptyBucket() };

    for (const tx of state.transactions) {
      const c = normCur(tx.currency);
      const b = res[c];
      const amt = Number(tx.amount) || 0;
      if (tx.type === 'income') {
        b.mainIncome += amt;
      } else if (tx.type === 'outsource') {
        b.outsourceIncome += amt;
      } else if (tx.type === 'expense') {
        b.totalExpense += amt;
        b.expenseCount += 1;
        if (tx.date === today) b.todayExpense += amt;
      }
    }

    for (const u of state.udhaars) {
      const c = normCur(u.currency);
      const b = res[c];
      const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
      if (rem > 0) {
        if (u.type === 'receivable') b.pendingReceivable += rem;
        else b.pendingPayable += rem;
      }
    }

    for (const c of ['PKR', 'AED']) {
      const b = res[c];
      b.totalIncome = b.mainIncome + b.outsourceIncome;
      b.balance = b.totalIncome - b.totalExpense;
      b.netWorth = b.balance + b.pendingReceivable - b.pendingPayable;
    }

    return res;
  }

  function formatDateDisplay(iso) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || '';
    const [y, m, d] = iso.split('-');
    return `${d}/${m}/${y}`;
  }

  function getDueInfo(u) {
    if (!u || !u.dueDate) return null;
    const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
    if (rem <= 0) return null;
    const today = new Date(todayISO() + 'T00:00:00');
    const due = new Date(u.dueDate + 'T00:00:00');
    if (isNaN(due.getTime())) return null;
    const daysLeft = Math.round((due.getTime() - today.getTime()) / 86400000);
    const remindBefore = u.remindDays !== undefined && u.remindDays !== '' ? Number(u.remindDays) : 3;
    if (daysLeft < 0) return { level: 'overdue', daysLeft, label: `🔴 Overdue (${Math.abs(daysLeft)}d late)`, isAlert: true };
    if (daysLeft === 0) return { level: 'today', daysLeft: 0, label: '🟠 Due TODAY!', isAlert: true };
    if (daysLeft <= remindBefore) return { level: 'soon', daysLeft, label: `🔔 Due in ${daysLeft}d`, isAlert: true };
    return { level: 'later', daysLeft, label: `⏰ Due: ${formatDateDisplay(u.dueDate)}`, isAlert: false };
  }

  function renderTransactionItem(tx) {
    const cur = normCur(tx.currency);
    const cat = getCategoryObj(tx.type, tx.category);
    const label = state.settings.lang === 'ur' ? cat.ur : cat.en;
    const isOut = tx.type === 'expense';
    const sign = isOut ? '-' : '+';
    const amtClass = isOut ? 'text-red' : tx.type === 'outsource' ? 'text-purple' : 'text-green';

    const card = document.createElement('div');
    card.className = 'entry-card';
    card.innerHTML = `
      <div class="entry-left">
        <div class="entry-badge ${tx.type}">${cat.icon}</div>
        <div class="entry-info">
          <div class="entry-title">${escapeHtml(label)} <span class="cur-chip">${cur}</span></div>
          <div class="entry-meta"><span class="date-pill">📅 ${escapeHtml(formatDateDisplay(tx.date))}</span></div>
          ${tx.note ? `<div class="remarks-line">📝 ${escapeHtml(tx.note)}</div>` : ''}
        </div>
      </div>
      <div class="entry-right">
        <div class="entry-amount ${amtClass}">${sign}${formatMoney(tx.amount, cur)}</div>
        <div class="entry-actions">
          <button type="button" class="mini-btn" data-edit-tx="${tx.id}">${t('edit')}</button>
          <button type="button" class="mini-btn danger" data-del-tx="${tx.id}">${t('del')}</button>
        </div>
      </div>
    `;
    return card;
  }

  function renderDueReminders() {
    const alerts = state.udhaars
      .map((u) => ({ u, info: getDueInfo(u) }))
      .filter((x) => x.info && x.info.isAlert)
      .sort((a, b) => a.info.daysLeft - b.info.daysLeft);

    const badge = document.getElementById('bellBadge');
    if (badge) {
      badge.textContent = alerts.length;
      badge.classList.toggle('hidden', alerts.length === 0);
    }

    const homeBox = document.getElementById('homeDueAlerts');
    if (homeBox) {
      if (alerts.length === 0) {
        homeBox.classList.add('hidden');
      } else {
        homeBox.classList.remove('hidden');
        homeBox.innerHTML = `
          <div class="due-alerts-head">
            <span>🔔 Payment Reminders (${alerts.length})</span>
            <button type="button" class="mini-btn gold" id="openRemindersFromHome">View All</button>
          </div>
          ${alerts.slice(0, 3).map(({ u, info }) => {
            const cur = normCur(u.currency);
            const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
            const sign = u.type === 'payable' ? '-' : '+';
            return `<div class="due-alert-row">
              <div style="min-width:0">
                <div style="font-size:13px;font-weight:800">${escapeHtml(u.person)} <span class="due-pill ${info.level}">${info.label}</span></div>
                <div style="font-size:11px;color:var(--muted);margin-top:2px">Last Date: <strong>${escapeHtml(formatDateDisplay(u.dueDate))}</strong>${u.note ? ' · ' + escapeHtml(u.note) : ''}</div>
              </div>
              <div style="text-align:right;flex-shrink:0">
                <div style="font-size:13px;font-weight:800" class="${u.type === 'receivable' ? 'text-green' : 'text-amber'}">${sign}${formatMoney(rem, cur)}</div>
                <button type="button" class="mini-btn primary" style="margin-top:3px" data-settle-partial="${u.id}">✓ Pay</button>
              </div>
            </div>`;
          }).join('')}
        `;
      }
    }

    const modalList = document.getElementById('remindersModalList');
    if (modalList) {
      const allDated = state.udhaars
        .map((u) => ({ u, info: getDueInfo(u) }))
        .filter((x) => x.info)
        .sort((a, b) => a.info.daysLeft - b.info.daysLeft);
      if (allDated.length === 0) {
        modalList.innerHTML = `<div class="empty-state">No upcoming payment reminders.<br><small>Add a <strong>Last / Due Date</strong> on any Credit Card or Udhaar entry to get reminded automatically!</small></div>`;
      } else {
        modalList.innerHTML = allDated.map(({ u, info }) => {
          const cur = normCur(u.currency);
          const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
          const sign = u.type === 'payable' ? '-' : '+';
          return `<div class="due-alert-row">
            <div style="min-width:0">
              <div style="font-size:13px;font-weight:800">${escapeHtml(u.person)} <span class="cur-chip">${cur}</span> <span class="due-pill ${info.level}">${info.label}</span></div>
              <div style="font-size:11.5px;color:var(--muted);margin-top:2px">📅 Last Date: <strong>${escapeHtml(formatDateDisplay(u.dueDate))}</strong> (${u.type === 'payable' ? 'Dena Hai' : 'Lena Hai'})</div>
              ${u.note ? `<div class="remarks-line">📝 ${escapeHtml(u.note)}</div>` : ''}
            </div>
            <div style="text-align:right;flex-shrink:0">
              <div style="font-size:13.5px;font-weight:800" class="${u.type === 'receivable' ? 'text-green' : 'text-amber'}">${sign}${formatMoney(rem, cur)}</div>
              <button type="button" class="mini-btn primary" style="margin-top:4px" data-settle-partial="${u.id}">✓ Pay</button>
            </div>
          </div>`;
        }).join('');
      }
    }

    // Fire browser/phone Notification once per day for due/overdue payments
    if (alerts.length > 0 && 'Notification' in window && Notification.permission === 'granted') {
      const todayKey = 'hk_notified_' + todayISO();
      if (!localStorage.getItem(todayKey)) {
        localStorage.setItem(todayKey, '1');
        const first = alerts[0];
        const rem = Math.max(0, (Number(first.u.amount) || 0) - (Number(first.u.settledAmount) || 0));
        try {
          new Notification(`🔔 Hisab Kitab: ${alerts.length} Payment Reminder${alerts.length > 1 ? 's' : ''}`, {
            body: `${first.u.person}: ${formatMoney(rem, first.u.currency)} (${first.info.label})`
          });
        } catch {}
      }
    }
  }

  function renderAccounts() {
    if (!Array.isArray(state.accounts)) state.accounts = DEFAULT_ACCOUNTS.map((a) => ({ ...a }));
    const totAED = state.accounts.filter((a) => normCur(a.currency) === 'AED').reduce((s, a) => s + (Number(a.balance) || 0), 0);
    const totPKR = state.accounts.filter((a) => normCur(a.currency) === 'PKR').reduce((s, a) => s + (Number(a.balance) || 0), 0);
    const elAED = document.getElementById('accTotalAED');
    const elPKR = document.getElementById('accTotalPKR');
    if (elAED) elAED.textContent = formatMoney(totAED, 'AED');
    if (elPKR) elPKR.textContent = formatMoney(totPKR, 'PKR');

    const listEl = document.getElementById('homeAccountsList');
    if (!listEl) return;
    const effectiveCur = accCurFilter !== 'ALL' ? accCurFilter : currencyView;
    const filtered = state.accounts.filter((a) => effectiveCur === 'ALL' || normCur(a.currency) === effectiveCur);
    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="muted-text" style="text-align:center;padding:10px">No accounts in this currency. Tap ＋ Add.</div>`;
      return;
    }
    listEl.innerHTML = filtered.map((a) => {
      const cur = normCur(a.currency);
      const flag = cur === 'PKR' ? '🇵🇰' : '🇦🇪';
      return `<div class="acc-row">
        <div class="acc-row-left">
          <div class="acc-name">${flag} ${escapeHtml(a.name)} <span class="cur-chip">${cur}</span></div>
          <div class="acc-meta">📅 ${escapeHtml(formatDateDisplay(a.date || todayISO()))}${a.remarks ? ' · ' + escapeHtml(a.remarks) : ''}</div>
        </div>
        <div class="acc-row-right">
          <span class="acc-bal ${cur === 'PKR' ? 'text-gold' : ''}">${formatMoney(a.balance, cur)}</span>
          <button type="button" class="mini-btn" data-edit-acc="${a.id}" title="Update Balance">✏️</button>
        </div>
      </div>`;
    }).join('');
  }

  function renderHome() {
    const byCur = computeTotalsByCurrency();
    const pkr = byCur.PKR;
    const aed = byCur.AED;
    const rate = state.settings.aedToPkr || 76;

    document.getElementById('heroBalancePKR').textContent = formatMoney(pkr.balance, 'PKR');
    document.getElementById('heroBalanceAED').textContent = formatMoney(aed.balance, 'AED');

    const combinedInPKR = pkr.balance + aed.balance * rate;
    document.getElementById('heroCombinedPKR').textContent = formatMoney(combinedInPKR, 'PKR');
    document.getElementById('heroRateHint').textContent = `(1 AED = ${rate} PKR)`;

    // Highlight active currency view in hero
    const dualBoxes = document.querySelectorAll('#heroDualBalance .dual-bal-box');
    const divider = document.querySelector('#heroDualBalance .dual-bal-divider');
    if (currencyView === 'PKR') {
      dualBoxes[0].classList.remove('hidden');
      dualBoxes[1].classList.add('hidden');
      divider.classList.add('hidden');
      document.getElementById('heroCombinedRow').classList.add('hidden');
    } else if (currencyView === 'AED') {
      dualBoxes[0].classList.add('hidden');
      dualBoxes[1].classList.remove('hidden');
      divider.classList.add('hidden');
      document.getElementById('heroCombinedRow').classList.add('hidden');
    } else {
      dualBoxes[0].classList.remove('hidden');
      dualBoxes[1].classList.remove('hidden');
      divider.classList.remove('hidden');
      document.getElementById('heroCombinedRow').classList.remove('hidden');
    }

    document.getElementById('heroNetWorth').textContent = formatDual(pkr.netWorth, aed.netWorth);
    document.getElementById('heroTodayExpense').textContent = formatDual(pkr.todayExpense, aed.todayExpense);

    document.getElementById('statIncome').textContent = formatDual(pkr.totalIncome, aed.totalIncome);
    document.getElementById('statOutsourceSub').textContent = `${t('outsourceSub')}: ${formatDual(pkr.outsourceIncome, aed.outsourceIncome)}`;
    document.getElementById('statExpense').textContent = formatDual(pkr.totalExpense, aed.totalExpense);
    const expCount = currencyView === 'PKR' ? pkr.expenseCount : currencyView === 'AED' ? aed.expenseCount : pkr.expenseCount + aed.expenseCount;
    document.getElementById('statExpenseCount').textContent = `${expCount} ${t('entries')}`;
    document.getElementById('statReceivable').textContent = formatDual(pkr.pendingReceivable, aed.pendingReceivable);
    document.getElementById('statPayable').textContent = formatDual(pkr.pendingPayable, aed.pendingPayable);

    renderDueReminders();
    renderAccounts();

    const recentList = document.getElementById('recentList');
    recentList.innerHTML = '';
    const sorted = [...state.transactions]
      .filter((tx) => currencyView === 'ALL' || normCur(tx.currency) === currencyView)
      .sort((a, b) => (b.date + b.createdAt).localeCompare(a.date + a.createdAt));

    if (sorted.length === 0) {
      recentList.innerHTML = `<div class="empty-state">${t('noTransactions')}</div>`;
      return;
    }

    sorted.slice(0, 6).forEach((tx) => recentList.appendChild(renderTransactionItem(tx)));
  }

  function renderLedger() {
    const search = document.getElementById('ledgerSearch').value.trim().toLowerCase();
    const month = document.getElementById('ledgerMonth').value;
    const today = todayISO();

    const filtered = state.transactions
      .filter((tx) => {
        const cur = normCur(tx.currency);
        if (currencyView !== 'ALL' && cur !== currencyView) return false;
        if (ledgerFilter === 'today' && tx.date !== today) return false;
        if (ledgerFilter === 'income' && tx.type !== 'income') return false;
        if (ledgerFilter === 'outsource' && tx.type !== 'outsource') return false;
        if (ledgerFilter === 'expense' && tx.type !== 'expense') return false;
        if (month && !tx.date.startsWith(month)) return false;
        if (search) {
          const cat = getCategoryObj(tx.type, tx.category);
          const hay = `${tx.note || ''} ${cat.en} ${cat.ur} ${tx.date} ${cur}`.toLowerCase();
          if (!hay.includes(search)) return false;
        }
        return true;
      })
      .sort((a, b) => (b.date + b.createdAt).localeCompare(a.date + a.createdAt));

    const sums = { PKR: { in: 0, out: 0 }, AED: { in: 0, out: 0 } };
    filtered.forEach((tx) => {
      const c = normCur(tx.currency);
      if (tx.type === 'expense') sums[c].out += Number(tx.amount) || 0;
      else sums[c].in += Number(tx.amount) || 0;
    });

    document.getElementById('ledgerInTotal').textContent = formatDual(sums.PKR.in, sums.AED.in);
    document.getElementById('ledgerOutTotal').textContent = formatDual(sums.PKR.out, sums.AED.out);
    document.getElementById('ledgerNetTotal').textContent = formatDual(
      sums.PKR.in - sums.PKR.out,
      sums.AED.in - sums.AED.out
    );

    const list = document.getElementById('ledgerList');
    list.innerHTML = '';
    if (filtered.length === 0) {
      list.innerHTML = `<div class="empty-state">${t('noMatching')}</div>`;
      return;
    }
    filtered.forEach((tx) => list.appendChild(renderTransactionItem(tx)));
  }

  function renderUdhaar() {
    const byCur = computeTotalsByCurrency();
    const effCur = udhaarCountryCur !== 'ALL' ? udhaarCountryCur : currencyView;
    const fmtU = (pkrV, aedV) => effCur === 'PKR' ? formatMoney(pkrV, 'PKR') : effCur === 'AED' ? formatMoney(aedV, 'AED') : formatDual(pkrV, aedV);

    document.getElementById('udhaarLenaTotal').textContent = fmtU(byCur.PKR.pendingReceivable, byCur.AED.pendingReceivable);
    document.getElementById('udhaarDenaTotal').textContent = fmtU(byCur.PKR.pendingPayable, byCur.AED.pendingPayable);

    const q = (document.getElementById('udhaarSearch')?.value || '').trim().toLowerCase();
    const filtered = state.udhaars
      .filter((u) => {
        const cur = normCur(u.currency);
        if (effCur !== 'ALL' && cur !== effCur) return false;
        const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
        if (udhaarFilter === 'open' && !(rem > 0)) return false;
        if (udhaarFilter === 'due') {
          const di = getDueInfo(u);
          if (!di) return false;
        }
        if (udhaarFilter === 'receivable' && !(rem > 0 && u.type === 'receivable')) return false;
        if (udhaarFilter === 'payable' && !(rem > 0 && u.type === 'payable')) return false;
        if (udhaarFilter === 'settled' && !(rem <= 0)) return false;
        if (q) {
          const hay = `${u.person || ''} ${u.note || ''} ${u.date || ''} ${u.dueDate || ''} ${cur}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (udhaarFilter === 'due') {
          return (getDueInfo(a)?.daysLeft ?? 999) - (getDueInfo(b)?.daysLeft ?? 999);
        }
        return (b.date + (b.createdAt || '')).localeCompare(a.date + (a.createdAt || ''));
      });

    const list = document.getElementById('udhaarList');
    list.innerHTML = '';
    if (filtered.length === 0) {
      list.innerHTML = `<div class="empty-state">${t('noUdhaar')}</div>`;
      return;
    }

    filtered.forEach((u) => {
      const cur = normCur(u.currency);
      const total = Number(u.amount) || 0;
      const settled = Number(u.settledAmount) || 0;
      const rem = Math.max(0, total - settled);
      const pct = total > 0 ? Math.min(100, Math.round((settled / total) * 100)) : 100;
      const isSettled = rem <= 0;
      const tagClass = isSettled ? 'settled' : u.type;
      const tagText = isSettled ? t('settledLabel') : u.type === 'receivable' ? t('udhaarLena') : t('udhaarDena');
      const dueInfo = getDueInfo(u);
      const amtSign = !isSettled && u.type === 'payable' ? '-' : '';

      const card = document.createElement('div');
      card.className = 'udhaar-card';
      card.innerHTML = `
        <div class="udhaar-card-top">
          <div>
            <span class="udhaar-tag ${tagClass}">${tagText}</span>
            <span class="cur-chip">${cur === 'PKR' ? '🇵🇰 PKR' : '🇦🇪 AED'}</span>
            ${dueInfo ? `<span class="due-pill ${dueInfo.level}">${dueInfo.label}</span>` : ''}
            <div class="entry-title">${escapeHtml(u.person)}</div>
            <div class="entry-meta" style="margin-top:3px">
              <span class="date-pill">📅 ${escapeHtml(formatDateDisplay(u.date))}</span>
              ${u.dueDate && !isSettled ? `<span class="date-pill" style="margin-inline-start:4px;color:#fde68a">⏰ Last: ${escapeHtml(formatDateDisplay(u.dueDate))}</span>` : ''}
            </div>
            ${u.note ? `<div class="remarks-line">📝 ${escapeHtml(u.note)}</div>` : ''}
          </div>
          <div class="entry-right">
            <div class="entry-amount ${u.type === 'receivable' ? 'text-green' : 'text-amber'}">${amtSign}${formatMoney(rem, cur)}</div>
            <div class="entry-meta">${t('totalLabel')}: ${formatMoney(total, cur)}</div>
          </div>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
        <div class="udhaar-card-footer">
          ${
            !isSettled
              ? `<button type="button" class="mini-btn primary" data-settle-partial="${u.id}">${t('partialPay')}</button>
                 <button type="button" class="mini-btn gold" data-addmore-udhaar="${u.id}">${t('addMoreBtn')}</button>
                 <button type="button" class="mini-btn" data-settle-full="${u.id}">${t('markSettled')}</button>`
              : ''
          }
          <button type="button" class="mini-btn" data-edit-udhaar="${u.id}">✏️ ${t('edit')}</button>
          <button type="button" class="mini-btn danger" data-del-udhaar="${u.id}">${t('del')}</button>
        </div>
      `;
      list.appendChild(card);
    });
  }

  function renderReports() {
    const byCur = computeTotalsByCurrency();
    const rate = state.settings.aedToPkr || 76;

    const toBase = (pkrVal, aedVal) => {
      if (currencyView === 'PKR') return pkrVal;
      if (currencyView === 'AED') return aedVal;
      return pkrVal + aedVal * rate;
    };

    const incContainer = document.getElementById('incomeBreakdown');
    incContainer.innerHTML = '';

    const mainBase = toBase(byCur.PKR.mainIncome, byCur.AED.mainIncome);
    const outBase = toBase(byCur.PKR.outsourceIncome, byCur.AED.outsourceIncome);
    const totIncBase = mainBase + outBase;

    if (totIncBase <= 0) {
      incContainer.innerHTML = `<div class="muted-text">${t('noDataYet')}</div>`;
    } else {
      const items = [
        {
          label: t('mainIncomeLabel'),
          pct: Math.round((mainBase / totIncBase) * 100),
          display: formatDual(byCur.PKR.mainIncome, byCur.AED.mainIncome),
          cls: 'income-bar'
        },
        {
          label: t('outsourceIncomeLabel'),
          pct: Math.round((outBase / totIncBase) * 100),
          display: formatDual(byCur.PKR.outsourceIncome, byCur.AED.outsourceIncome),
          cls: 'outsource-bar'
        }
      ];
      items.forEach((it) => {
        const row = document.createElement('div');
        row.className = 'bar-row';
        row.innerHTML = `
          <div class="bar-head">
            <span>${escapeHtml(it.label)} (${it.pct}%)</span>
            <strong>${it.display}</strong>
          </div>
          <div class="bar-track"><div class="bar-fill ${it.cls}" style="width:${it.pct}%"></div></div>
        `;
        incContainer.appendChild(row);
      });
    }

    const expContainer = document.getElementById('expenseBreakdown');
    expContainer.innerHTML = '';
    const byCat = {};
    state.transactions
      .filter((tx) => tx.type === 'expense' && (currencyView === 'ALL' || normCur(tx.currency) === currencyView))
      .forEach((tx) => {
        const c = normCur(tx.currency);
        if (!byCat[tx.category]) byCat[tx.category] = { PKR: 0, AED: 0 };
        byCat[tx.category][c] += Number(tx.amount) || 0;
      });

    const totExpBase = toBase(byCur.PKR.totalExpense, byCur.AED.totalExpense);
    const entries = Object.entries(byCat)
      .map(([catId, vals]) => ({ catId, vals, base: toBase(vals.PKR, vals.AED) }))
      .sort((a, b) => b.base - a.base);

    if (entries.length === 0 || totExpBase <= 0) {
      expContainer.innerHTML = `<div class="muted-text">${t('noDataYet')}</div>`;
    } else {
      entries.forEach(({ catId, vals, base }) => {
        const cat = getCategoryObj('expense', catId);
        const label = state.settings.lang === 'ur' ? cat.ur : cat.en;
        const pct = Math.round((base / totExpBase) * 100);
        const row = document.createElement('div');
        row.className = 'bar-row';
        row.innerHTML = `
          <div class="bar-head">
            <span>${cat.icon} ${escapeHtml(label)} (${pct}%)</span>
            <strong>${formatDual(vals.PKR, vals.AED)}</strong>
          </div>
          <div class="bar-track"><div class="bar-fill expense-bar" style="width:${pct}%"></div></div>
        `;
        expContainer.appendChild(row);
      });
    }

    renderAuditLog();
  }

  function renderAuditLog() {
    const el = document.getElementById('auditLogList');
    if (!el) return;
    el.innerHTML = '';
    const logs = Array.isArray(state.auditLog) ? state.auditLog : [];
    if (logs.length === 0) {
      el.innerHTML = `<div class="muted-text" style="margin:0">${t('noAuditYet')}</div>`;
      return;
    }
    logs.slice(0, 25).forEach((item) => {
      const div = document.createElement('div');
      div.className = 'entry-card';
      div.style.padding = '9px 11px';
      div.innerHTML = `
        <div class="entry-info" style="flex:1">
          <div class="entry-title" style="font-size:13px">${escapeHtml(item.action)} — ${escapeHtml(item.detail)}</div>
          <div class="entry-meta" style="font-size:11px">${escapeHtml(item.time)}</div>
        </div>
      `;
      el.appendChild(div);
    });
  }

  function renderAll() {
    applyThemeAndLang();
    renderHome();
    renderLedger();
    renderUdhaar();
    renderKhatas();
    renderReports();
  }

  function switchTab(tab, pushHistory = true) {
    if (pushHistory && tab !== activeTab) {
      tabHistory.push(activeTab);
      if (tabHistory.length > 20) tabHistory.shift();
    }
    activeTab = tab;
    document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
    document.getElementById(`tab-${tab}`).classList.add('active');
    document.querySelectorAll('.nav-item').forEach((n) => {
      n.classList.toggle('active', n.dataset.tab === tab);
    });
    const fab = document.getElementById('fabBtn');
    if (fab) {
      fab.classList.toggle('hidden', tab === 'home' || tab === 'reports');
    }
    document.getElementById('mainContent').scrollTop = 0;
  }

  // Native Android Back Button Handler
  window.handleAndroidBack = function () {
    const openModals = ['txModal', 'udhaarModal', 'addMoreModal', 'settleModal', 'accountModal', 'khataModal', 'khataEntryModal'];
    for (const id of openModals) {
      const el = document.getElementById(id);
      if (el && !el.classList.contains('hidden')) {
        el.classList.add('hidden');
        return 'handled';
      }
    }
    if (activeTab === 'khatas' && activeKhataId) {
      activeKhataId = null;
      renderKhatas();
      return 'handled';
    }
    if (tabHistory.length > 0) {
      const prev = tabHistory.pop();
      switchTab(prev, false);
      return 'handled';
    }
    if (activeTab !== 'home') {
      switchTab('home', false);
      return 'handled';
    }
    return 'exit';
  };

  function populateTxCategories(type, selectedId) {
    const sel = document.getElementById('txCategory');
    sel.innerHTML = '';
    const list = CATEGORIES[type] || [];
    list.forEach((c) => {
      const opt = document.createElement('option');
      opt.value = c.id;
      opt.textContent = `${c.icon} ${state.settings.lang === 'ur' ? c.ur : c.en}`;
      sel.appendChild(opt);
    });
    if (selectedId && list.some((c) => c.id === selectedId)) {
      sel.value = selectedId;
    }
  }

  function setTxType(type, selectedCat) {
    currentTxType = type;
    document.querySelectorAll('#txTypeSegment .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.txType === type);
    });
    populateTxCategories(type, selectedCat);
  }

  function setTxCurrency(cur) {
    currentTxCurrency = normCur(cur);
    document.querySelectorAll('#txCurrencyToggle .cur-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.txCur === currentTxCurrency);
    });
  }

  function openTxModal(type = 'expense', txToEdit = null) {
    document.getElementById('txForm').reset();
    if (txToEdit) {
      document.getElementById('txModalTitle').textContent = t('editTransaction');
      document.getElementById('txId').value = txToEdit.id;
      setTxType(txToEdit.type, txToEdit.category);
      setTxCurrency(txToEdit.currency);
      document.getElementById('txAmount').value = txToEdit.amount;
      document.getElementById('txDate').value = txToEdit.date;
      document.getElementById('txNote').value = txToEdit.note || '';
    } else {
      document.getElementById('txModalTitle').textContent = t('addTransaction');
      document.getElementById('txId').value = '';
      setTxType(type);
      setTxCurrency(currencyView === 'ALL' ? state.settings.currency : currencyView);
      document.getElementById('txDate').value = todayISO();
    }
    document.getElementById('txModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('txAmount').focus(), 60);
  }

  function setUdhaarType(type) {
    currentUdhaarType = type;
    document.querySelectorAll('#udhaarTypeSegment .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.udhaarType === type);
    });
  }

  function setUdhaarCurrency(cur) {
    currentUdhaarCurrency = normCur(cur);
    document.querySelectorAll('#udhaarCurrencyToggle .cur-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.udhaarCur === currentUdhaarCurrency);
    });
  }

  function openUdhaarModal(type = 'receivable', udhaarToEdit = null) {
    document.getElementById('udhaarForm').reset();
    const cashRow = document.getElementById('udhaarAffectCashRow');
    if (udhaarToEdit) {
      document.getElementById('udhaarModalTitle').textContent = t('editUdhaarEntry');
      document.getElementById('udhaarId').value = udhaarToEdit.id;
      setUdhaarType(udhaarToEdit.type);
      setUdhaarCurrency(udhaarToEdit.currency);
      document.getElementById('udhaarPerson').value = udhaarToEdit.person || '';
      document.getElementById('udhaarAmount').value = udhaarToEdit.amount;
      document.getElementById('udhaarDate').value = udhaarToEdit.date || todayISO();
      document.getElementById('udhaarDueDate').value = udhaarToEdit.dueDate || '';
      document.getElementById('udhaarRemindDays').value = String(udhaarToEdit.remindDays !== undefined ? udhaarToEdit.remindDays : 3);
      document.getElementById('udhaarNote').value = udhaarToEdit.note || '';
      if (cashRow) cashRow.classList.add('hidden');
    } else {
      document.getElementById('udhaarModalTitle').textContent = t('addUdhaarEntry');
      document.getElementById('udhaarId').value = '';
      setUdhaarType(type);
      const defCur = udhaarCountryCur !== 'ALL' ? udhaarCountryCur : (currencyView === 'ALL' ? state.settings.currency : currencyView);
      setUdhaarCurrency(defCur);
      document.getElementById('udhaarDate').value = todayISO();
      document.getElementById('udhaarDueDate').value = '';
      document.getElementById('udhaarRemindDays').value = '3';
      if (cashRow) cashRow.classList.remove('hidden');
    }
    document.getElementById('udhaarModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('udhaarPerson').focus(), 60);
  }

  function setAccCurrency(cur) {
    currentAccCurrency = normCur(cur);
    document.querySelectorAll('#accCurrencyToggle .cur-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.accCur === currentAccCurrency);
    });
  }

  function openAccountBalModal(accToEdit = null) {
    document.getElementById('accountBalForm').reset();
    const delBtn = document.getElementById('delAccBtn');
    if (accToEdit) {
      document.getElementById('accModalTitle').textContent = '✏️ Update Account Balance';
      document.getElementById('accId').value = accToEdit.id;
      document.getElementById('accName').value = accToEdit.name || '';
      document.getElementById('accBalance').value = accToEdit.balance ?? 0;
      setAccCurrency(accToEdit.currency);
      document.getElementById('accDate').value = accToEdit.date || todayISO();
      document.getElementById('accRemarks').value = accToEdit.remarks || '';
      if (delBtn) delBtn.classList.remove('hidden');
    } else {
      document.getElementById('accModalTitle').textContent = '🏦 Add Account / Wallet';
      document.getElementById('accId').value = '';
      setAccCurrency(accCurFilter !== 'ALL' ? accCurFilter : 'PKR');
      document.getElementById('accDate').value = todayISO();
      if (delBtn) delBtn.classList.add('hidden');
    }
    document.getElementById('accountBalModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('accBalance').focus(), 60);
  }

  function openAddMoreModal(udhaarId) {
    const u = state.udhaars.find((x) => x.id === udhaarId);
    if (!u) return;
    const cur = normCur(u.currency);
    const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
    document.getElementById('addMoreForm').reset();
    document.getElementById('addMoreUdhaarId').value = u.id;
    document.getElementById('addMoreSummary').textContent = `${u.person} (${cur}) — Current Remaining: ${formatMoney(rem, cur)}`;
    document.getElementById('addMoreModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('addMoreAmount').focus(), 60);
  }

  function openSettleModal(udhaarId) {
    const u = state.udhaars.find((x) => x.id === udhaarId);
    if (!u) return;
    const cur = normCur(u.currency);
    const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
    document.getElementById('settleUdhaarId').value = u.id;
    document.getElementById('settleSummary').textContent = `${u.person} (${cur}) — ${t('remainingLabel')}: ${formatMoney(rem, cur)}`;
    const amtInput = document.getElementById('settleAmount');
    amtInput.max = rem;
    amtInput.value = rem;
    document.getElementById('settleAffectCash').checked = true;
    document.getElementById('settleModal').classList.remove('hidden');
    setTimeout(() => amtInput.focus(), 60);
  }

  function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
  }

  function recordUdhaarPayment(udhaarId, payAmount, affectCash) {
    const u = state.udhaars.find((x) => x.id === udhaarId);
    if (!u) return;
    const cur = normCur(u.currency);
    const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
    const actual = Math.min(rem, Number(payAmount) || 0);
    if (actual <= 0) return;

    u.settledAmount = (Number(u.settledAmount) || 0) + actual;
    logAudit('Udhaar Payment', `${u.person}: ${formatMoney(actual, cur)}`);

    if (affectCash) {
      const isReceivable = u.type === 'receivable';
      state.transactions.push({
        id: 'tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        type: isReceivable ? 'outsource' : 'expense',
        category: isReceivable ? 'udhaar_received' : 'udhaar_repaid',
        currency: cur,
        amount: actual,
        date: todayISO(),
        note: `${isReceivable ? 'Udhaar received from' : 'Udhaar paid to'} ${u.person}`,
        createdAt: new Date().toISOString()
      });
    }

    saveState();
    renderAll();
    showToast(t('settledToast'));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function downloadFile(filename, content, mime) {
    if (window.AndroidBridge && typeof window.AndroidBridge.saveFile === 'function') {
      window.AndroidBridge.saveFile(filename, content, mime);
      return;
    }
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function bindEvents() {
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('fabBtn').addEventListener('click', () => {
      if (activeTab === 'udhaar') openUdhaarModal('receivable');
      else if (activeTab === 'khatas') {
        if (activeKhataId) openKhataEntryModal('in');
        else openKhataModal();
      } else openTxModal('expense');
    });

    document.getElementById('langToggle').addEventListener('click', () => {
      state.settings.lang = state.settings.lang === 'en' ? 'ur' : 'en';
      saveState();
      renderAll();
    });

    document.getElementById('themeToggle').addEventListener('click', () => {
      state.settings.theme = state.settings.theme === 'dark' ? 'light' : 'dark';
      saveState();
      renderAll();
    });

    document.querySelectorAll('#currencyViewPills .cv-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        currencyView = btn.dataset.cv;
        document.querySelectorAll('#currencyViewPills .cv-pill').forEach((b) => {
          b.classList.toggle('active', b.dataset.cv === currencyView);
        });
        renderAll();
      });
    });

    document.getElementById('currencySelect').addEventListener('change', (e) => {
      state.settings.currency = normCur(e.target.value);
      saveState();
      renderAll();
    });

    document.getElementById('exchangeRateInput').addEventListener('change', (e) => {
      const val = parseFloat(e.target.value);
      if (val > 0) {
        state.settings.aedToPkr = val;
        saveState();
        renderAll();
      }
    });

    document.querySelectorAll('[data-open-tx]').forEach((btn) => {
      btn.addEventListener('click', () => openTxModal(btn.dataset.openTx));
    });

    document.getElementById('quickUdhaarBtn').addEventListener('click', () => openUdhaarModal('receivable'));
    document.getElementById('viewAllLedgerBtn').addEventListener('click', () => switchTab('ledger'));

    document.querySelectorAll('[data-quick-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        ledgerFilter = btn.dataset.quickFilter;
        document.querySelectorAll('#ledgerFilters .chip').forEach((c) => {
          c.classList.toggle('active', c.dataset.filter === ledgerFilter);
        });
        switchTab('ledger');
        renderLedger();
      });
    });

    document.querySelectorAll('[data-goto-udhaar]').forEach((btn) => {
      btn.addEventListener('click', () => {
        udhaarFilter = btn.dataset.gotoUdhaar;
        document.querySelectorAll('#udhaarFilters .chip').forEach((c) => {
          c.classList.toggle('active', c.dataset.ufilter === udhaarFilter);
        });
        switchTab('udhaar');
        renderUdhaar();
      });
    });

    document.getElementById('ledgerSearch').addEventListener('input', renderLedger);
    document.getElementById('ledgerMonth').addEventListener('change', renderLedger);
    document.querySelectorAll('#ledgerFilters .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        ledgerFilter = chip.dataset.filter;
        document.querySelectorAll('#ledgerFilters .chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderLedger();
      });
    });

    document.querySelectorAll('[data-open-udhaar]').forEach((btn) => {
      btn.addEventListener('click', () => openUdhaarModal(btn.dataset.openUdhaar));
    });

    document.getElementById('udhaarSearch').addEventListener('input', renderUdhaar);

    document.querySelectorAll('#udhaarFilters .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        udhaarFilter = chip.dataset.ufilter;
        document.querySelectorAll('#udhaarFilters .chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderUdhaar();
      });
    });

    document.querySelectorAll('#txTypeSegment .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => setTxType(btn.dataset.txType));
    });

    document.querySelectorAll('#txCurrencyToggle .cur-btn').forEach((btn) => {
      btn.addEventListener('click', () => setTxCurrency(btn.dataset.txCur));
    });

    document.querySelectorAll('#udhaarTypeSegment .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => setUdhaarType(btn.dataset.udhaarType));
    });

    document.querySelectorAll('#udhaarCurrencyToggle .cur-btn').forEach((btn) => {
      btn.addEventListener('click', () => setUdhaarCurrency(btn.dataset.udhaarCur));
    });

    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.add('hidden');
      });
    });

    document.getElementById('txForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('txId').value;
      const amount = parseFloat(document.getElementById('txAmount').value);
      const category = document.getElementById('txCategory').value;
      const date = document.getElementById('txDate').value || todayISO();
      const note = document.getElementById('txNote').value.trim();

      if (!amount || amount <= 0) return;

      if (id) {
        const idx = state.transactions.findIndex((x) => x.id === id);
        if (idx !== -1) {
          const prev = state.transactions[idx];
          state.transactions[idx] = {
            ...prev,
            type: currentTxType,
            currency: currentTxCurrency,
            category,
            amount,
            date,
            note
          };
          logAudit('Edited', `${formatMoney(prev.amount, prev.currency)} → ${formatMoney(amount, currentTxCurrency)} (${note || category})`);
        }
      } else {
        state.transactions.push({
          id: 'tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          type: currentTxType,
          currency: currentTxCurrency,
          category,
          amount,
          date,
          note,
          createdAt: new Date().toISOString()
        });
        logAudit('Added ' + currentTxType, `${formatMoney(amount, currentTxCurrency)} (${note || category})`);
      }

      saveState();
      closeModal('txModal');
      renderAll();
      showToast(t('savedToast'));
    });

    document.getElementById('udhaarForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('udhaarId').value;
      const person = document.getElementById('udhaarPerson').value.trim();
      const amount = parseFloat(document.getElementById('udhaarAmount').value);
      const date = document.getElementById('udhaarDate').value || todayISO();
      const dueDate = document.getElementById('udhaarDueDate').value || '';
      const remindDays = Number(document.getElementById('udhaarRemindDays').value ?? 3);
      const note = document.getElementById('udhaarNote').value.trim();
      const affectCash = document.getElementById('udhaarAffectCash').checked;

      if (!person || !amount || amount <= 0) return;

      if (id) {
        const idx = state.udhaars.findIndex((x) => x.id === id);
        if (idx !== -1) {
          const prev = state.udhaars[idx];
          state.udhaars[idx] = {
            ...prev,
            type: currentUdhaarType,
            currency: currentUdhaarCurrency,
            person,
            amount,
            settledAmount: Math.min(Number(prev.settledAmount) || 0, amount),
            date,
            dueDate,
            remindDays,
            note
          };
          logAudit('Edited Udhaar', `${person}: ${formatMoney(prev.amount, prev.currency)} → ${formatMoney(amount, currentUdhaarCurrency)}`);
        }
      } else {
        state.udhaars.push({
          id: 'ud_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          type: currentUdhaarType,
          currency: currentUdhaarCurrency,
          person,
          amount,
          settledAmount: 0,
          date,
          dueDate,
          remindDays,
          note,
          createdAt: new Date().toISOString()
        });
        logAudit(currentUdhaarType === 'receivable' ? 'Udhaar Lena' : 'Udhaar Dena', `${person}: ${formatMoney(amount, currentUdhaarCurrency)}${dueDate ? ' (Due ' + dueDate + ')' : ''}`);

        if (affectCash) {
          const isReceivable = currentUdhaarType === 'receivable';
          state.transactions.push({
            id: 'tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
            type: isReceivable ? 'expense' : 'outsource',
            category: isReceivable ? 'udhaar_given' : 'udhaar_taken',
            currency: currentUdhaarCurrency,
            amount,
            date,
            note: `${isReceivable ? 'Udhaar given to' : 'Udhaar borrowed from'} ${person}`,
            createdAt: new Date().toISOString()
          });
        }
      }

      saveState();
      closeModal('udhaarModal');
      renderAll();
      showToast(t('savedToast'));
    });

    document.getElementById('addMoreForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('addMoreUdhaarId').value;
      const extra = parseFloat(document.getElementById('addMoreAmount').value);
      const extraNote = document.getElementById('addMoreNote').value.trim();
      const affectCash = document.getElementById('addMoreAffectCash').checked;
      const u = state.udhaars.find((x) => x.id === id);
      if (!u || !extra || extra <= 0) return;

      const cur = normCur(u.currency);
      const prevAmt = Number(u.amount) || 0;
      u.amount = prevAmt + extra;
      if (extraNote) u.note = u.note ? `${u.note} | +${extra} (${extraNote})` : `+${extra} (${extraNote})`;
      logAudit('Added More Udhaar', `${u.person}: +${formatMoney(extra, cur)} (Total: ${formatMoney(u.amount, cur)})`);

      if (affectCash) {
        const isReceivable = u.type === 'receivable';
        state.transactions.push({
          id: 'tx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
          type: isReceivable ? 'expense' : 'outsource',
          category: isReceivable ? 'udhaar_given' : 'udhaar_taken',
          currency: cur,
          amount: extra,
          date: todayISO(),
          note: `${isReceivable ? 'Extra udhaar given to' : 'Extra udhaar taken from'} ${u.person}${extraNote ? ' — ' + extraNote : ''}`,
          createdAt: new Date().toISOString()
        });
      }

      saveState();
      closeModal('addMoreModal');
      renderAll();
      showToast(t('savedToast'));
    });

    document.getElementById('settleForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('settleUdhaarId').value;
      const amt = parseFloat(document.getElementById('settleAmount').value);
      const affectCash = document.getElementById('settleAffectCash').checked;
      recordUdhaarPayment(id, amt, affectCash);
      closeModal('settleModal');
    });

    document.getElementById('mainContent').addEventListener('click', (e) => {
      const editTxId = e.target.getAttribute('data-edit-tx');
      if (editTxId) {
        const tx = state.transactions.find((x) => x.id === editTxId);
        if (tx) openTxModal(tx.type, tx);
        return;
      }

      const delTxId = e.target.getAttribute('data-del-tx');
      if (delTxId) {
        if (confirm(t('confirmDelete'))) {
          const old = state.transactions.find((x) => x.id === delTxId);
          state.transactions = state.transactions.filter((x) => x.id !== delTxId);
          if (old) logAudit('Deleted', `${formatMoney(old.amount, old.currency)} (${old.note || old.category})`);
          saveState();
          renderAll();
          showToast(t('deletedToast'));
        }
        return;
      }

      const partialId = e.target.getAttribute('data-settle-partial');
      if (partialId) {
        openSettleModal(partialId);
        return;
      }

      const addMoreId = e.target.getAttribute('data-addmore-udhaar');
      if (addMoreId) {
        openAddMoreModal(addMoreId);
        return;
      }

      const editUdId = e.target.getAttribute('data-edit-udhaar');
      if (editUdId) {
        const u = state.udhaars.find((x) => x.id === editUdId);
        if (u) openUdhaarModal(u.type, u);
        return;
      }

      const remindUdId = e.target.getAttribute('data-remind-udhaar');
      if (remindUdId) {
        const u = state.udhaars.find((x) => x.id === remindUdId);
        if (u) {
          const cur = normCur(u.currency);
          const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
          const msg = u.type === 'receivable'
            ? `Assalam-o-Alaikum ${u.person},\nFriendly reminder regarding your pending balance of *${formatMoney(rem, cur)}*${u.note ? ` (${u.note})` : ''}.\n— Hisab Kitab`
            : `Assalam-o-Alaikum ${u.person},\nBalance record update: Payable amount *${formatMoney(rem, cur)}*${u.note ? ` (${u.note})` : ''}.\n— Hisab Kitab`;
          if (window.AndroidBridge && typeof window.AndroidBridge.shareText === 'function') {
            window.AndroidBridge.shareText('Udhaar Reminder', msg);
          } else if (navigator.share) {
            navigator.share({ title: 'Udhaar Reminder', text: msg }).catch(() => {});
          } else {
            navigator.clipboard?.writeText(msg).catch(() => {});
            showToast('Reminder copied! Paste in WhatsApp');
          }
        }
        return;
      }

      const fullId = e.target.getAttribute('data-settle-full');
      if (fullId) {
        const u = state.udhaars.find((x) => x.id === fullId);
        if (u) {
          const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
          recordUdhaarPayment(fullId, rem, true);
        }
        return;
      }

      const delUdId = e.target.getAttribute('data-del-udhaar');
      if (delUdId) {
        if (confirm(t('confirmDelete'))) {
          state.udhaars = state.udhaars.filter((x) => x.id !== delUdId);
          saveState();
          renderAll();
          showToast(t('deletedToast'));
        }
      }
    });

    // Smart Google Sheet / CSV Importer
    function parseCsvLine(line) {
      const out = [];
      let cur = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') {
          if (inQuotes && line[i + 1] === '"') {
            cur += '"';
            i++;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (ch === ',' && !inQuotes) {
          out.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      out.push(cur.trim());
      return out;
    }

    function parseSmartDate(raw) {
      if (!raw) return todayISO();
      const s = raw.trim();
      if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
      const dmy = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})$/);
      if (dmy) {
        let a = parseInt(dmy[1], 10);
        let b = parseInt(dmy[2], 10);
        let y = parseInt(dmy[3], 10);
        if (y < 100) y += 2000;
        let day = a;
        let mon = b;
        if (b > 12) { mon = a; day = b; }
        return `${y}-${String(mon).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      }
      const parsed = new Date(s);
      if (!isNaN(parsed.getTime())) {
        const off = parsed.getTimezoneOffset();
        return new Date(parsed.getTime() - off * 60000).toISOString().slice(0, 10);
      }
      return todayISO();
    }

    function parseMoneyVal(raw) {
      if (!raw) return 0;
      const cleaned = String(raw).replace(/[^0-9.\-]/g, '');
      const n = parseFloat(cleaned);
      return isNaN(n) ? 0 : n;
    }

    document.getElementById('importCsvInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const bytes = new Uint8Array(reader.result);
          const isZipExcel = (bytes.length >= 2 && bytes[0] === 0x50 && bytes[1] === 0x4B) || /\.xlsx?$/i.test(file.name);
          let text = '';
          if (isZipExcel) {
            if (typeof XLSX === 'undefined') {
              showToast('Excel (.xlsx) reader needs internet — or upload .CSV file!');
              return;
            }
            const wb = XLSX.read(bytes, { type: 'array' });
            const ws = wb.Sheets[wb.SheetNames[0]];
            text = XLSX.utils.sheet_to_csv(ws);
          } else {
            text = new TextDecoder('utf-8').decode(bytes).replace(/^\uFEFF/, '');
          }
          const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
          if (lines.length < 2) {
            showToast(t('csvNoRows'));
            return;
          }

          // Auto-find header row within first 15 lines
          let headerIdx = 0;
          for (let r = 0; r < Math.min(15, lines.length); r++) {
            const colsLower = parseCsvLine(lines[r]).map((h) => h.toLowerCase().trim());
            const hits = colsLower.filter((h) =>
              ['date', 'amount', 'payment', 'type', 'income', 'expense', 'section', 'name', 'note', 'remarks'].some((k) => h.includes(k))
            ).length;
            if (hits >= 2) {
              headerIdx = r;
              break;
            }
          }

          const headers = parseCsvLine(lines[headerIdx]).map((h) => h.toLowerCase().trim());
          const findCol = (keywords) => headers.findIndex((h) => keywords.some((k) => h.includes(k)));

          const colSection = findCol(['section']);
          const colDate = findCol(['date', 'tarikh', 'day', 'time']);
          const colType = findCol(['type', 'kind', 'status']);
          const colCat = findCol(['category', 'cat', 'head', 'khata']);
          const colPerson = findCol(['person', 'item', 'name']);
          const colCur = findCol(['currency', 'cur']);
          const colNote = findCol(['remark', 'note', 'desc', 'detail', 'particular', 'title']);
          const colAmount = findCol(['amount', 'payment', 'total', 'rs', 'pkr', 'aed', 'price', 'value']);
          const colIn = findCol(['income', 'cash in', 'credit', 'inflow', 'received', 'jama', 'kamaya']);
          const colOut = findCol(['expense', 'cash out', 'debit', 'outflow', 'paid', 'kharch', 'laga']);

          const importedTx = [];
          const importedUd = [];
          const importedAcc = [];
          const importedKhMap = {};
          const defaultCur = state.settings.currency || 'AED';

          const addKhataEntry = (kName, icon, type, amount, date, note, remarks = '', kCur = defaultCur) => {
            if (!importedKhMap[kName]) {
              importedKhMap[kName] = {
                id: 'kh_' + Date.now() + '_' + Object.keys(importedKhMap).length,
                name: kName,
                icon,
                currency: kCur,
                entries: []
              };
            }
            importedKhMap[kName].entries.push({
              id: 'ke_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
              type,
              amount: Math.abs(amount),
              date,
              note,
              remarks
            });
          };

          // 0) AUTO-DETECT FAIZAN'S 3-TABLE SIDE-BY-SIDE GOOGLE SHEET CSV (UAE AED + PAKISTAN PKR + CAR)
          const firstRowJoined = (lines[0] || '').toUpperCase();
          const hasMultiSideBySide =
            (firstRowJoined.includes('PAYMENT') && firstRowJoined.includes('PAKISTAN')) ||
            (lines.slice(0, 5).some((ln) => (ln.match(/\bname\s*,\s*date\s*,\s*payment/gi) || []).length >= 2));

          if (hasMultiSideBySide) {
            // Find the row with repeated "Name,Date,Payment,Remarks" headers
            let hdrRowIdx = -1;
            let hdrCols = [];
            for (let r = 0; r < Math.min(8, lines.length); r++) {
              const c = parseCsvLine(lines[r]).map((x) => x.trim().toLowerCase());
              if (c.filter((x) => x === 'name').length >= 2) {
                hdrRowIdx = r;
                hdrCols = c;
                break;
              }
            }
            // Locate start column of each 4-column block (Name, Date, Payment, Remarks)
            const blocks = [];
            const titleCols = parseCsvLine(lines[0] || '');
            if (hdrRowIdx >= 0) {
              for (let c = 0; c < hdrCols.length; c++) {
                if (hdrCols[c] === 'name' && (hdrCols[c + 1] || '').includes('date')) {
                  // Look for title near column c in row 0
                  let title = '';
                  for (let k = Math.max(0, c - 1); k <= Math.min(titleCols.length - 1, c + 2); k++) {
                    if (titleCols[k] && titleCols[k].trim()) { title = titleCols[k].trim(); break; }
                  }
                  blocks.push({ startCol: c, title });
                }
              }
            }

            if (blocks.length >= 2) {
              blocks.forEach((blk) => {
                const tUp = blk.title.toUpperCase();
                const isPak = tUp.includes('PAKISTAN') || tUp.includes('PKR');
                const isCar = tUp.startsWith('CAR ');
                const cur = isPak ? 'PKR' : 'AED';
                let subBlock = isCar ? 'car_exp' : 'main';
                const carName = isCar ? blk.title : 'CAR S91363';

                for (let i = hdrRowIdx + 1; i < lines.length; i++) {
                  const row = parseCsvLine(lines[i]);
                  const c0 = (row[blk.startCol] || '').trim();
                  const c1 = (row[blk.startCol + 1] || '').trim();
                  const c2 = (row[blk.startCol + 2] || '').trim();
                  const c3 = (row[blk.startCol + 3] || '').trim();
                  if (!c0 && !c1 && !c2 && !c3) continue;

                  const up0 = c0.toUpperCase();
                  if (/^(NAME|MONTH)$/i.test(c0) && /DATE/i.test(c1)) continue;
                  if (up0.includes('PAYMENT WITH ME PAK')) { subBlock = 'pak_accounts'; continue; }
                  if (up0.includes('PAYMENT WITH ME')) { subBlock = 'with_me'; continue; }
                  if (up0.includes('PENDING')) { subBlock = 'pending'; continue; }
                  if (up0.includes('CAR RENT') && !c1 && !c2) { subBlock = 'car_rent'; continue; }
                  if (/^TOTAL$/i.test(c0) || /^TOTAL$/i.test(c1) || up0.startsWith('BALANCE ')) continue;
                  if (!c0) continue;

                  const val = parseMoneyVal(c2);
                  const dt = parseSmartDate(c1);

                  if (isCar) {
                    if (val === 0) continue;
                    addKhataEntry(carName, '🚗', subBlock === 'car_rent' ? 'in' : 'out', Math.abs(val), dt, c0, c3, 'AED');
                    continue;
                  }

                  if (isPak) {
                    const isAccRow = subBlock === 'pak_accounts' || /\b(ubl|hbl|wallet|home)\b/i.test(`${c0} ${c3}`);
                    if (isAccRow) {
                      importedAcc.push({
                        id: 'acc_csv_' + Date.now() + '_' + importedAcc.length,
                        name: c3 ? `${c0} (${c3.replace(/\(pkr\)/i, '').trim()})` : c0,
                        currency: 'PKR',
                        balance: val,
                        date: dt,
                        remarks: c3 || 'Pakistan Account'
                      });
                      continue;
                    }
                    if (val === 0) continue;
                    importedUd.push({
                      id: 'ud_csv_' + Date.now() + '_' + importedUd.length,
                      type: val >= 0 ? 'receivable' : 'payable',
                      currency: 'PKR',
                      person: c0,
                      amount: Math.abs(val),
                      settledAmount: 0,
                      date: dt,
                      dueDate: '',
                      remindDays: 3,
                      note: c3,
                      createdAt: new Date().toISOString()
                    });
                    continue;
                  }

                  // UAE (AED) Block
                  const isUaeAcc = /^(ei account|nbd account|wallet|home|faizan ubl|sobia ubl)$/i.test(c0);
                  if (isUaeAcc) {
                    if (val === 0 && /ubl/i.test(c0)) continue;
                    if (val === 0 && importedAcc.some((a) => a.name.toLowerCase() === c0.toLowerCase())) continue;
                    importedAcc.push({
                      id: 'acc_csv_' + Date.now() + '_' + importedAcc.length,
                      name: c0,
                      currency: 'AED',
                      balance: val,
                      date: dt,
                      remarks: c3
                    });
                    continue;
                  }

                  if (val === 0) continue;
                  importedUd.push({
                    id: 'ud_csv_' + Date.now() + '_' + importedUd.length,
                    type: val >= 0 ? 'receivable' : 'payable',
                    currency: 'AED',
                    person: c0,
                    amount: Math.abs(val),
                    settledAmount: 0,
                    date: dt,
                    dueDate: '',
                    remindDays: 3,
                    note: c3,
                    createdAt: new Date().toISOString()
                  });
                }
              });

              const importedKhatas = Object.values(importedKhMap);
              const khCount = importedKhatas.reduce((s, k) => s + k.entries.length, 0);
              const totalCount = importedAcc.length + importedUd.length + khCount;
              if (totalCount > 0) {
                const ok = confirm(
                  `Excel Sheet read ho gayi! Found ${totalCount} entries:\n• ${importedAcc.length} Accounts (UAE + Pakistan)\n• ${importedUd.length} Udhaar / Credit Cards (AED + PKR)\n• ${khCount} Car Khata entries\n\nSab import kar dein?`
                );
                if (!ok) return;
                if (importedAcc.length > 0) state.accounts = importedAcc;
                state.udhaars.push(...importedUd);
                state.khatas.push(...importedKhatas);
                logAudit('Imported Excel Sheet', `${totalCount} entries from ${file.name}`);
                saveState();
                renderAll();
                showToast(`✅ ${totalCount} entries imported from Excel sheet!`);
                return;
              }
            }
          }

          // Detect multi-section ledger sheet (e.g. TOTAL MY PAYMENT / CAR S91363 / CAR RENT / Pending Payment)
          let currentBlock = 'main';
          let activeCarKhataName = 'CAR Sheet';

          for (let i = headerIdx + 1; i < lines.length; i++) {
            const cols = parseCsvLine(lines[i]);
            if (cols.every((c) => !c)) continue;

            const c0 = (cols[0] || '').trim();
            const c1 = (cols[1] || '').trim();
            const c2 = (cols[2] || '').trim();
            const c3 = (cols[3] || '').trim();
            const rowJoin = cols.join(' ').toLowerCase();

            // Skip sub-header rows inside multi-section CSVs
            if (/^(name|month)$/i.test(c0) && /date/i.test(c1)) continue;

            // Detect section banners
            if (c0 && !c1 && !c2) {
              const up = c0.toUpperCase();
              if (up.includes('PAYMENT WITH ME')) { currentBlock = 'with_me'; continue; }
              if (up.includes('CAR RENT')) { currentBlock = 'car_rent'; continue; }
              if (up.startsWith('CAR ')) { currentBlock = 'car_exp'; activeCarKhataName = c0; continue; }
              if (up.includes('PENDING')) { currentBlock = 'pending'; continue; }
            }

            // Skip TOTAL / DIFFERENCE / blank-name summary rows
            if (!c0 && (/\btotal\b/i.test(c1) || !c1)) continue;
            if (/\btotal\b|\bdifference\b|\bbalance\s+\d/i.test(rowJoin) && (!c1 || !c3)) continue;

            const sec = colSection >= 0 ? (cols[colSection] || '').trim().toUpperCase() : '';
            const date = colDate >= 0 ? parseSmartDate(cols[colDate]) : todayISO();
            const rawCur = colCur >= 0 ? String(cols[colCur] || '').toUpperCase() : '';
            let currency = defaultCur;
            if (rawCur.includes('AED')) currency = 'AED';
            else if (rawCur.includes('PKR') || rawCur.includes('RS')) currency = 'PKR';

            const personOrItem = colPerson >= 0 ? (cols[colPerson] || '').trim() : c0;
            const note = colNote >= 0 ? (cols[colNote] || '').trim() : c3;
            const rawCat = colCat >= 0 ? (cols[colCat] || '').trim() : '';

            // 1. Our own Full-Sheet CSV format (Section column present)
            if (sec === 'ACCOUNT') {
              importedAcc.push({
                id: 'acc_' + Date.now() + '_' + i,
                name: personOrItem || 'Account',
                currency,
                balance: parseMoneyVal(colAmount >= 0 ? cols[colAmount] : '0'),
                date,
                remarks: note
              });
              continue;
            }

            if (sec === 'UDHAAR') {
              const amt = Math.abs(parseMoneyVal(colAmount >= 0 ? cols[colAmount] : '0'));
              if (amt <= 0) continue;
              const rawT = colType >= 0 ? (cols[colType] || '').toLowerCase() : '';
              const uType = rawT.includes('dena') || rawT.includes('pay') ? 'payable' : 'receivable';
              const dueMatch = note.match(/Due:\s*(\d{4}-\d{2}-\d{2})/i);
              const cleanNote = note.replace(/\|?\s*Due:\s*\d{4}-\d{2}-\d{2}/i, '').replace(/^Total:[^|]+\|?\s*/i, '').trim();
              importedUd.push({
                id: 'ud_' + Date.now() + '_' + i,
                type: uType,
                currency,
                person: personOrItem || cleanNote || 'Unknown',
                amount: amt,
                settledAmount: 0,
                date,
                dueDate: dueMatch ? dueMatch[1] : '',
                remindDays: 3,
                note: cleanNote,
                createdAt: new Date().toISOString()
              });
              continue;
            }

            if (sec === 'KHATA') {
              const val = parseMoneyVal(colAmount >= 0 ? cols[colAmount] : '0');
              if (val === 0) continue;
              addKhataEntry(rawCat || 'Imported Sheet', '📂', val >= 0 ? 'in' : 'out', val, date, personOrItem || note || 'Entry', note);
              continue;
            }

            // 2. Multi-Section Smart Routing (CAR / CAR RENT / PENDING / VISA / SDS / UDHAAR / ACCOUNTS)
            if (colSection < 0 && colAmount >= 0) {
              const val = parseMoneyVal(cols[colAmount]);
              if (val === 0) continue;
              const combined = `${personOrItem} ${note}`.toLowerCase();

              if (currentBlock === 'car_exp') {
                addKhataEntry(activeCarKhataName, '🚗', 'out', Math.abs(val), date, personOrItem || 'Car Expense', note !== personOrItem ? note : '');
                continue;
              }
              if (currentBlock === 'car_rent') {
                addKhataEntry(activeCarKhataName, '🚗', 'in', Math.abs(val), date, personOrItem || 'Car Rent', note);
                continue;
              }
              if (currentBlock === 'pending') {
                importedUd.push({
                  id: 'ud_' + Date.now() + '_' + i,
                  type: 'receivable',
                  currency,
                  person: personOrItem || 'Pending',
                  amount: Math.abs(val),
                  settledAmount: 0,
                  date,
                  note,
                  createdAt: new Date().toISOString()
                });
                continue;
              }

              // Skip CAR RENT summary offset row in PAYMENT WITH ME so car rent isn't double-counted
              if (/^car\s*rent$/i.test(personOrItem)) continue;

              // Route SDS / FMDS into dedicated Partners Khata
              if (/\bsds\b|\bfmds\b/.test(combined)) {
                addKhataEntry('SDS & Partners', '👤', val >= 0 ? 'in' : 'out', Math.abs(val), date, personOrItem, note);
                continue;
              }

              // Route Visa / PCC / ILOE into dedicated Visa Khata
              if (/\bvisa\b|\bpcc\b|\biloe\b/.test(combined)) {
                addKhataEntry('Visa & PCC Hisab', '🛂', val >= 0 ? 'in' : 'out', Math.abs(val), date, personOrItem, note);
                continue;
              }

              // Route Bank / Wallet / Home accounts into Main Income Ledger
              if (/^(ei|enbd|wallet|home|ubl|bank|salary)$/i.test(personOrItem) && val > 0 && !/\bcc\b/.test(combined)) {
                importedTx.push({
                  id: 'tx_' + Date.now() + '_' + i,
                  type: 'income',
                  category: 'main_other',
                  currency,
                  amount: Math.abs(val),
                  date,
                  note: note ? `${personOrItem} — ${note}` : personOrItem,
                  createdAt: new Date().toISOString()
                });
                continue;
              }

              // Route Loans, Credit Cards & Person Balances into Udhaar (Lena / Dena)
              if (
                currentBlock === 'with_me' ||
                /\bloan\b|\bcc\b|\bpending\b|\bbalance\b|\bpayment\b|\btransfer\b|\bmedical\b|\bextra\b|\bgym\b/.test(combined)
              ) {
                importedUd.push({
                  id: 'ud_' + Date.now() + '_' + i,
                  type: val >= 0 ? 'receivable' : 'payable',
                  currency,
                  person: personOrItem || 'Entry',
                  amount: Math.abs(val),
                  settledAmount: 0,
                  date,
                  note,
                  createdAt: new Date().toISOString()
                });
                continue;
              }
            }

            // 3. Generic Separate Income/In and Expense/Out columns
            if (colIn >= 0 && colOut >= 0 && colIn !== colOut) {
              const inVal = Math.abs(parseMoneyVal(cols[colIn]));
              const outVal = Math.abs(parseMoneyVal(cols[colOut]));
              if (inVal > 0) {
                importedTx.push({
                  id: 'tx_' + Date.now() + '_' + i + '_in',
                  type: 'income',
                  category: 'main_other',
                  currency,
                  amount: inVal,
                  date,
                  note: personOrItem || note || rawCat || 'Sheet Income',
                  createdAt: new Date().toISOString()
                });
              }
              if (outVal > 0) {
                importedTx.push({
                  id: 'tx_' + Date.now() + '_' + i + '_out',
                  type: 'expense',
                  category: 'exp_other',
                  currency,
                  amount: outVal,
                  date,
                  note: personOrItem || note || rawCat || 'Sheet Expense',
                  createdAt: new Date().toISOString()
                });
              }
              continue;
            }

            // 4. Generic Single Amount / Payment column
            if (colAmount >= 0) {
              const rawAmtStr = cols[colAmount] || '';
              if (!rawCur) {
                if (/aed/i.test(rawAmtStr)) currency = 'AED';
                else if (/pkr|rs/i.test(rawAmtStr)) currency = 'PKR';
              }
              const val = parseMoneyVal(rawAmtStr);
              if (val === 0) continue;

              const rawType = colType >= 0 ? (cols[colType] || '').toLowerCase() : '';
              let type = val < 0 ? 'expense' : 'income';
              if (rawType.includes('outsource') || rawType.includes('other inc') || rawType.includes('freelance')) {
                type = 'outsource';
              } else if (rawType.includes('inc') || rawType.includes('credit') || rawType.includes('salary')) {
                type = 'income';
              } else if (rawType.includes('exp') || rawType.includes('debit')) {
                type = 'expense';
              }

              const catLow = rawCat.toLowerCase();
              const catList = CATEGORIES[type] || [];
              const matchedCat = catList.find((c) => c.id === catLow || c.en.toLowerCase() === catLow);
              const category = matchedCat ? matchedCat.id : (type === 'income' ? 'main_other' : type === 'outsource' ? 'gift' : 'exp_other');
              const combinedNote = personOrItem && note && personOrItem !== note ? `${personOrItem} — ${note}` : (personOrItem || note || rawCat);

              importedTx.push({
                id: 'tx_' + Date.now() + '_' + i,
                type,
                category,
                currency,
                amount: Math.abs(val),
                date,
                note: combinedNote,
                createdAt: new Date().toISOString()
              });
            }
          }

          const importedKhatas = Object.values(importedKhMap);
          const totalCount = importedAcc.length + importedTx.length + importedUd.length + importedKhatas.reduce((s, k) => s + k.entries.length, 0);
          if (totalCount === 0) {
            showToast(t('csvNoRows'));
            return;
          }

          const ok = confirm(
            state.settings.lang === 'ur'
              ? `شیٹ سے ${totalCount} اندراجات ملے ہیں (${importedAcc.length} اکاؤنٹس، ${importedTx.length} لیجر، ${importedUd.length} ادھار، ${importedKhatas.length} کھاتے)۔ کیا سب شامل کر دیں؟`
              : `Found ${totalCount} entries (${importedAcc.length} accounts, ${importedTx.length} ledger, ${importedUd.length} udhaar, ${importedKhatas.length} khatas). Import all?`
          );
          if (!ok) return;

          if (importedAcc.length > 0) state.accounts = importedAcc;
          state.transactions.push(...importedTx);
          state.udhaars.push(...importedUd);
          state.khatas.push(...importedKhatas);
          logAudit('Imported CSV', `${totalCount} entries added from ${file.name}`);
          saveState();
          renderAll();
          showToast(`${totalCount} ${t('csvImportedToast')}`);
        } catch (err) {
          console.error('Import error:', err);
          showToast('Import error: ' + (err?.message || t('invalidBackup')));
        }
      };
      reader.readAsArrayBuffer(file);
      e.target.value = '';
    });

    document.getElementById('exportCsvBtn').addEventListener('click', () => {
      const q = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
      const lines = ['Section,Date,Type / Status,Category / Khata,Person / Item,Currency,Amount,Remarks / Note'];

      (state.accounts || []).forEach((a) => {
        lines.push([
          'ACCOUNT',
          a.date || todayISO(),
          'Balance',
          normCur(a.currency) === 'PKR' ? 'Pakistan' : 'UAE',
          q(a.name),
          normCur(a.currency),
          Number(a.balance) || 0,
          q(a.remarks || '')
        ].join(','));
      });

      state.transactions.forEach((tx) => {
        lines.push([
          'LEDGER',
          tx.date,
          tx.type,
          tx.category,
          q(tx.note || tx.category),
          normCur(tx.currency),
          tx.type === 'expense' ? -Math.abs(tx.amount) : Math.abs(tx.amount),
          q(tx.note || '')
        ].join(','));
      });

      state.udhaars.forEach((u) => {
        const rem = Math.max(0, (Number(u.amount) || 0) - (Number(u.settledAmount) || 0));
        const duePart = u.dueDate ? ` | Due: ${u.dueDate}` : '';
        lines.push([
          'UDHAAR',
          u.date,
          u.type === 'receivable' ? 'Lena Hai' : 'Dena Hai',
          rem <= 0 ? 'Settled' : 'Pending',
          q(u.person),
          normCur(u.currency),
          rem,
          q(`Total: ${u.amount}, Settled: ${u.settledAmount || 0}${u.note ? ' | ' + u.note : ''}${duePart}`)
        ].join(','));
      });

      (state.khatas || []).forEach((k) => {
        (k.entries || []).forEach((e) => {
          lines.push([
            'KHATA',
            e.date,
            e.type === 'in' ? 'Kamaya (+)' : 'Laga (-)',
            q(k.name),
            q(e.note || ''),
            normCur(k.currency),
            e.type === 'out' ? -Math.abs(e.amount) : Math.abs(e.amount),
            q(e.remarks || '')
          ].join(','));
        });
      });

      const csv = '\uFEFF' + lines.join('\n');
      const fname = `hisab-kitab-full-sheet-${todayISO()}.csv`;
      if (window.AndroidBridge && typeof window.AndroidBridge.saveAndShareFile === 'function') {
        window.AndroidBridge.saveAndShareFile(fname, csv, 'text/csv');
      } else {
        downloadFile(fname, csv, 'text/csv;charset=utf-8;');
      }
      showToast(t('csvToast'));
    });

    document.getElementById('backupDriveBtn').addEventListener('click', () => {
      const fname = `hisab-kitab-backup-${todayISO()}.json`;
      const content = JSON.stringify(state, null, 2);
      if (window.AndroidBridge && typeof window.AndroidBridge.saveAndShareFile === 'function') {
        window.AndroidBridge.saveAndShareFile(fname, content, 'application/json');
      } else {
        downloadFile(fname, content, 'application/json');
      }
      showToast(t('backupToast'));
    });

    document.getElementById('clearHistoryLogBtn').addEventListener('click', () => {
      if (confirm('Clear edit history log?')) {
        state.auditLog = [];
        saveState();
        renderAuditLog();
      }
    });

    document.getElementById('restoreJsonInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          if (!Array.isArray(parsed.transactions) || !Array.isArray(parsed.udhaars)) {
            throw new Error('Invalid format');
          }
          state = {
            transactions: parsed.transactions.map((x) => ({ ...x, currency: normCur(x.currency) })),
            udhaars: parsed.udhaars.map((x) => ({ ...x, currency: normCur(x.currency) })),
            khatas: Array.isArray(parsed.khatas) ? parsed.khatas : (state.khatas || []),
            accounts: Array.isArray(parsed.accounts) ? parsed.accounts.map((a) => ({ ...a, currency: normCur(a.currency) })) : (state.accounts || DEFAULT_ACCOUNTS.map((a) => ({ ...a }))),
            auditLog: Array.isArray(parsed.auditLog) ? parsed.auditLog : (state.auditLog || []),
            settings: { ...state.settings, ...(parsed.settings || {}) }
          };
          saveState();
          renderAll();
          showToast(t('restoredToast'));
        } catch (err) {
          console.error('Import error:', err);
          showToast('Import error: ' + (err?.message || t('invalidBackup')));
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('clearDataBtn').addEventListener('click', () => {
      if (confirm(t('confirmClear'))) {
        state.transactions = [];
        state.udhaars = [];
        saveState();
        renderAll();
        showToast(t('clearedToast'));
      }
    });

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      document.getElementById('installBtn').classList.remove('hidden');
    });

    document.getElementById('installBtn').addEventListener('click', async () => {
      if (!deferredInstallPrompt) return;
      deferredInstallPrompt.prompt();
      await deferredInstallPrompt.userChoice;
      deferredInstallPrompt = null;
      document.getElementById('installBtn').classList.add('hidden');
    });
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch((err) => {
        console.warn('SW registration failed:', err);
      });
    });
  }

  const APPS_SCRIPT_CODE = `function doPost(e) {
  var data = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var txSheet = ss.getSheetByName('Ledger') || ss.insertSheet('Ledger');
  txSheet.clear();
  txSheet.appendRow(['Date', 'Type', 'Category', 'Currency', 'Amount', 'Note']);
  (data.transactions || []).forEach(function(t) {
    txSheet.appendRow([t.date, t.type, t.category, t.currency, t.amount, t.note || '']);
  });
  var udSheet = ss.getSheetByName('Udhaar') || ss.insertSheet('Udhaar');
  udSheet.clear();
  udSheet.appendRow(['Date', 'Type', 'Person', 'Currency', 'Total', 'Settled', 'Remaining', 'Note']);
  (data.udhaars || []).forEach(function(u) {
    var rem = Math.max(0, (Number(u.amount)||0) - (Number(u.settledAmount)||0));
    udSheet.appendRow([u.date, u.type, u.person, u.currency, u.amount, u.settledAmount||0, rem, u.note || '']);
  });
  return ContentService.createTextOutput('OK');
}`;

  function updateCloudUI() {
    const dot = document.getElementById('syncDot');
    const userEl = document.getElementById('cloudStatusUser');
    const subEl = document.getElementById('cloudStatusSub');
    const badgeEl = document.getElementById('cloudStatusBadge');
    const loggedOut = document.getElementById('loggedOutView');
    const loggedIn = document.getElementById('loggedInView');
    const signedInEmail = document.getElementById('signedInEmail');

    if (fbUser) {
      dot.classList.add('online');
      userEl.textContent = fbUser.email || fbUser.displayName || 'Cloud User';
      subEl.textContent = 'Multi-device real-time sync active';
      badgeEl.textContent = 'Synced';
      badgeEl.classList.add('connected');
      loggedOut.classList.add('hidden');
      loggedIn.classList.remove('hidden');
      signedInEmail.textContent = fbUser.email || fbUser.displayName || 'Signed In';
    } else {
      dot.classList.remove('online');
      userEl.textContent = 'Offline Mode (Local)';
      subEl.textContent = 'Sign in to sync across 2–3 phones';
      badgeEl.textContent = 'Local';
      badgeEl.classList.remove('connected');
      loggedOut.classList.remove('hidden');
      loggedIn.classList.add('hidden');
    }
  }

  async function initFirebaseIfConfigured() {
    const raw = (state.settings.firebaseConfig || '').trim();
    if (!raw || !navigator.onLine) return false;
    try {
      const cfg = JSON.parse(raw);
      if (!cfg.apiKey || !cfg.projectId) return false;
      const appMod = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js');
      const authMod = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js');
      const fsMod = await import('https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js');

      const fbApp = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(cfg);
      fbAuth = authMod.getAuth(fbApp);
      fbDb = fsMod.getFirestore(fbApp);
      window._fbAuthMod = authMod;
      window._fbFsMod = fsMod;

      authMod.onAuthStateChanged(fbAuth, (user) => {
        fbUser = user;
        updateCloudUI();
        if (fbDocUnsub) { fbDocUnsub(); fbDocUnsub = null; }
        if (user) {
          const ref = fsMod.doc(fbDb, 'users', user.uid, 'hisabKitab', 'ledger');
          fbDocUnsub = fsMod.onSnapshot(ref, (snap) => {
            if (!snap.exists()) {
              pushStateToCloud();
              return;
            }
            const remote = snap.data();
            if (remote && (remote.updatedAt || 0) > (state.updatedAt || 0)) {
              suppressRemoteWrite = true;
              state.transactions = Array.isArray(remote.transactions) ? remote.transactions : [];
              state.udhaars = Array.isArray(remote.udhaars) ? remote.udhaars : [];
              state.khatas = Array.isArray(remote.khatas) ? remote.khatas : (state.khatas || []);
              state.auditLog = Array.isArray(remote.auditLog) ? remote.auditLog : (state.auditLog || []);
              state.updatedAt = remote.updatedAt;
              localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
              renderAll();
              suppressRemoteWrite = false;
            }
          });
        }
      });
      return true;
    } catch (err) {
      console.warn('Firebase init failed:', err);
      return false;
    }
  }

  async function pushStateToCloud() {
    if (!fbUser || !fbDb || !window._fbFsMod) return;
    try {
      const ref = window._fbFsMod.doc(fbDb, 'users', fbUser.uid, 'hisabKitab', 'ledger');
      await window._fbFsMod.setDoc(ref, {
        transactions: state.transactions,
        udhaars: state.udhaars,
        khatas: state.khatas || [],
        auditLog: state.auditLog || [],
        updatedAt: state.updatedAt || Date.now()
      }, { merge: true });
    } catch (e) {
      console.warn('Cloud push error:', e);
    }
  }

  function bindCloudEvents() {
    document.getElementById('accountBtn').addEventListener('click', () => {
      document.getElementById('accountModal').classList.remove('hidden');
    });
    document.getElementById('openAccountFromSettings').addEventListener('click', () => {
      document.getElementById('accountModal').classList.remove('hidden');
    });

    document.getElementById('saveFirebaseConfigBtn').addEventListener('click', async () => {
      state.settings.firebaseConfig = document.getElementById('firebaseConfigInput').value.trim();
      saveState();
      const ok = await initFirebaseIfConfigured();
      showToast(ok ? 'Firebase Cloud Ready!' : 'Invalid Firebase JSON config');
    });

    function normalizeAuthEmail(raw) {
      const cleaned = String(raw || '').trim().toLowerCase().replace(/\s+/g, '');
      if (!cleaned) return '';
      if (cleaned.includes('@')) return cleaned;
      return `${cleaned.replace(/[^a-z0-9._-]/g, '')}@hisabkitab.app`;
    }

    function friendlyAuthError(err) {
      const code = (err && err.code) || '';
      if (code.includes('invalid-email')) return 'Please enter a valid email or username';
      if (code.includes('weak-password')) return 'Password must be at least 6 characters';
      if (code.includes('email-already-in-use')) return 'Account already exists — tap Sign In instead!';
      if (code.includes('invalid-credential') || code.includes('wrong-password') || code.includes('user-not-found')) {
        return 'Wrong email/username or password';
      }
      if (code.includes('network-request-failed')) return 'No internet connection for cloud login';
      return (err && err.message) || 'Authentication failed';
    }

    document.getElementById('emailLoginBtn').addEventListener('click', async () => {
      if (!fbAuth && !(await initFirebaseIfConfigured())) {
        showToast('Connect to internet to sign in');
        return;
      }
      const email = normalizeAuthEmail(document.getElementById('authEmail').value);
      const pass = document.getElementById('authPass').value;
      if (!email || !pass) {
        showToast('Please enter email/username and password');
        return;
      }
      try {
        await window._fbAuthMod.signInWithEmailAndPassword(fbAuth, email, pass);
        showToast('✅ Signed in & syncing!');
        closeModal('accountModal');
      } catch (err) {
        showToast(friendlyAuthError(err));
      }
    });

    document.getElementById('emailRegisterBtn').addEventListener('click', async () => {
      if (!fbAuth && !(await initFirebaseIfConfigured())) {
        showToast('Connect to internet to create account');
        return;
      }
      const email = normalizeAuthEmail(document.getElementById('authEmail').value);
      const pass = document.getElementById('authPass').value;
      if (!email) {
        showToast('Please enter an email or username');
        return;
      }
      if (!pass || pass.length < 6) {
        showToast('Password must be at least 6 characters');
        return;
      }
      try {
        await window._fbAuthMod.createUserWithEmailAndPassword(fbAuth, email, pass);
        showToast('✅ Account created & syncing!');
        closeModal('accountModal');
      } catch (err) {
        showToast(friendlyAuthError(err));
      }
    });

    // Live Currency Exchange Rate Checker (Free Open ER API + offline cache)
    function renderCachedRates() {
      const r = state.settings.liveRates;
      if (!r) return;
      if (r.AED) document.getElementById('rateAED').textContent = `${r.AED.toFixed(2)} PKR`;
      if (r.USD) document.getElementById('rateUSD').textContent = `${r.USD.toFixed(2)} PKR`;
      if (r.SAR) document.getElementById('rateSAR').textContent = `${r.SAR.toFixed(2)} PKR`;
      if (r.GBP) document.getElementById('rateGBP').textContent = `${r.GBP.toFixed(2)} PKR`;
      if (r.updated) document.getElementById('ratesUpdatedText').textContent = `Updated: ${r.updated}`;
    }

    async function fetchLiveRates(silent = false) {
      if (!navigator.onLine) {
        if (!silent) showToast('Offline — showing last saved rates');
        return;
      }
      try {
        const res = await fetch('https://open.er-api.com/v6/latest/USD');
        const data = await res.json();
        if (data && data.rates && data.rates.PKR) {
          const pkrPerUsd = data.rates.PKR;
          const rates = {
            USD: pkrPerUsd,
            AED: pkrPerUsd / (data.rates.AED || 3.6725),
            SAR: pkrPerUsd / (data.rates.SAR || 3.75),
            GBP: pkrPerUsd / (data.rates.GBP || 0.79),
            updated: new Date().toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
          };
          state.settings.liveRates = rates;
          state.settings.aedToPkr = Number(rates.AED.toFixed(2));
          saveState();
          renderCachedRates();
          renderHome();
          document.getElementById('exchangeRateInput').value = state.settings.aedToPkr;
          if (!silent) showToast(`✅ Live rates updated (1 AED = ${state.settings.aedToPkr} PKR)`);
        }
      } catch {
        if (!silent) showToast('Could not fetch live rates');
      }
    }

    document.getElementById('refreshRatesBtn').addEventListener('click', () => fetchLiveRates(false));
    renderCachedRates();
    fetchLiveRates(true);

    document.getElementById('forceCloudSyncBtn').addEventListener('click', async () => {
      await pushStateToCloud();
      showToast('✅ Cloud synced!');
    });

    document.getElementById('logoutBtn').addEventListener('click', async () => {
      if (fbAuth && window._fbAuthMod) {
        await window._fbAuthMod.signOut(fbAuth);
        showToast('Signed out');
      }
    });
  }

  // ========== KHATAS / SEPARATE PROJECT SHEETS ==========
  function renderKhatas() {
    if (!Array.isArray(state.khatas)) state.khatas = [];
    const listView = document.getElementById('khataListView');
    const detailView = document.getElementById('khataDetailView');
    const cardsEl = document.getElementById('khataCardsList');

    if (activeKhataId) {
      const k = state.khatas.find((x) => x.id === activeKhataId);
      if (!k) {
        activeKhataId = null;
      } else {
        listView.classList.add('hidden');
        detailView.classList.remove('hidden');
        renderKhataDetail(k);
        return;
      }
    }

    listView.classList.remove('hidden');
    detailView.classList.add('hidden');
    cardsEl.innerHTML = '';

    if (state.khatas.length === 0) {
      cardsEl.innerHTML = `<div class="empty-state">No separate khatas yet. Tap <b>+ New Khata</b> to create Car, Visa, or Person sheets — or import your CSV sheet in Reports!</div>`;
      return;
    }

    state.khatas.forEach((k) => {
      const cur = normCur(k.currency);
      let inSum = 0;
      let outSum = 0;
      (k.entries || []).forEach((e) => {
        if (e.type === 'in') inSum += Number(e.amount) || 0;
        else outSum += Number(e.amount) || 0;
      });
      const net = inSum - outSum;

      const card = document.createElement('div');
      card.className = 'khata-card';
      card.setAttribute('data-open-khata', k.id);
      card.innerHTML = `
        <div class="khata-card-head">
          <div class="khata-title-wrap">
            <div class="khata-icon">${k.icon || '📂'}</div>
            <div>
              <div class="khata-name">${escapeHtml(k.name)} <span class="cur-chip">${cur}</span></div>
              <div class="khata-sub">${(k.entries || []).length} sheet rows</div>
            </div>
          </div>
          <span style="color:var(--muted);font-size:18px;font-weight:800">›</span>
        </div>
        <div class="khata-metrics">
          <div>
            <span>${t('kKamaya')}</span>
            <strong class="text-green">${formatMoney(inSum, cur)}</strong>
          </div>
          <div>
            <span>${t('kLaga')}</span>
            <strong class="text-red">${formatMoney(outSum, cur)}</strong>
          </div>
          <div>
            <span>${t('kBacha')}</span>
            <strong class="${net >= 0 ? 'text-green' : 'text-red'}">${formatMoney(net, cur)}</strong>
          </div>
        </div>
      `;
      cardsEl.appendChild(card);
    });
  }

  function renderKhataDetail(k) {
    const cur = normCur(k.currency);
    document.getElementById('khataDetailTitle').textContent = `${k.icon || '📂'} ${k.name} (${cur})`;
    let inSum = 0;
    let outSum = 0;
    const entries = [...(k.entries || [])].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    entries.forEach((e) => {
      if (e.type === 'in') inSum += Number(e.amount) || 0;
      else outSum += Number(e.amount) || 0;
    });
    const net = inSum - outSum;

    document.getElementById('kdIn').textContent = formatMoney(inSum, cur);
    document.getElementById('kdOut').textContent = formatMoney(outSum, cur);
    const netEl = document.getElementById('kdNet');
    netEl.textContent = formatMoney(net, cur);
    netEl.className = net >= 0 ? 'text-green' : 'text-red';

    const tbody = document.getElementById('khataTableBody');
    tbody.innerHTML = '';
    if (entries.length === 0) {
      tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--muted);padding:20px">No entries yet. Tap + Kamaya or - Laga above.</td></tr>`;
      return;
    }

    entries.forEach((e) => {
      const tr = document.createElement('tr');
      const remHtml = e.remarks
        ? `<div style="font-size:11px;color:var(--muted);margin-top:2px">${escapeHtml(e.remarks)}</div>`
        : '';
      tr.innerHTML = `
        <td style="white-space:nowrap;color:var(--muted)">${escapeHtml(e.date || '')}</td>
        <td><strong>${escapeHtml(e.note || '')}</strong>${remHtml}</td>
        <td class="text-green" style="white-space:nowrap;font-weight:700">${e.type === 'in' ? '+' + formatMoney(e.amount, cur) : '-'}</td>
        <td class="text-red" style="white-space:nowrap;font-weight:700">${e.type === 'out' ? '-' + formatMoney(e.amount, cur) : '-'}</td>
        <td style="white-space:nowrap">
          <button type="button" class="mini-btn" data-edit-ke="${e.id}" style="margin-inline-end:4px">✏️</button>
          <button type="button" class="mini-btn danger" data-del-ke="${e.id}">✕</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }

  function openKhataModal() {
    document.getElementById('khataForm').reset();
    document.getElementById('khataCurSelect').value = state.settings.currency || 'AED';
    document.getElementById('khataModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('khataNameInput').focus(), 60);
  }

  function setKhataEntryType(type) {
    currentKhataEntryType = type;
    document.querySelectorAll('#khataEntryTypeSeg .seg-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.keType === type);
    });
  }

  function openKhataEntryModal(type = 'in', entryToEdit = null) {
    document.getElementById('khataEntryForm').reset();
    if (entryToEdit) {
      document.getElementById('khataEntryTitle').textContent = 'Edit Sheet Entry';
      document.getElementById('keId').value = entryToEdit.id;
      setKhataEntryType(entryToEdit.type);
      document.getElementById('keAmount').value = entryToEdit.amount;
      document.getElementById('keDate').value = entryToEdit.date || todayISO();
      document.getElementById('keNote').value = entryToEdit.note || '';
      document.getElementById('keRemarks').value = entryToEdit.remarks || '';
    } else {
      document.getElementById('khataEntryTitle').textContent = 'Add Sheet Entry';
      document.getElementById('keId').value = '';
      setKhataEntryType(type);
      document.getElementById('keDate').value = todayISO();
    }
    document.getElementById('khataEntryModal').classList.remove('hidden');
    setTimeout(() => document.getElementById('keAmount').focus(), 60);
  }

  function buildKhataShareText(k) {
    const cur = normCur(k.currency);
    let inSum = 0;
    let outSum = 0;
    const lines = [`*${k.icon || '📂'} ${k.name} — Sheet (${cur})*`, '──────────────────'];
    const sorted = [...(k.entries || [])].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
    sorted.forEach((e) => {
      if (e.type === 'in') inSum += Number(e.amount) || 0;
      else outSum += Number(e.amount) || 0;
      const sign = e.type === 'in' ? '✅ +' : '🔻 -';
      const remTxt = e.remarks ? ` (${e.remarks})` : '';
      lines.push(`${e.date} | ${e.note}${remTxt} : ${sign}${formatMoney(e.amount, cur)}`);
    });
    lines.push('──────────────────');
    lines.push(`*Kamaya (In):* ${formatMoney(inSum, cur)}`);
    lines.push(`*Laga (Out):* ${formatMoney(outSum, cur)}`);
    lines.push(`*Bacha (Net):* ${formatMoney(inSum - outSum, cur)}`);
    lines.push('_Generated by Hisab Kitab PRO_');
    return lines.join('\n');
  }

  function loadMy2026SheetData() {
    if (!confirm('Load your entire 2026 Sheet (Car S91363 Khata, Visa Khata, SDS Khata, Accounts, Credit Cards & Pending Udhaars)?')) return;
    state.settings.currency = 'AED';
    state.settings.aedToPkr = 76.5;
    state.transactions = [
      { id: 'sh_1', type: 'income', category: 'main_other', currency: 'AED', amount: 26001, date: '2026-12-28', note: 'EI — My Payment In account', createdAt: '2026-12-28T10:00:00Z' },
      { id: 'sh_2', type: 'income', category: 'main_other', currency: 'AED', amount: 17880, date: '2026-12-28', note: 'ENBD — ENBD Account', createdAt: '2026-12-28T10:01:00Z' },
      { id: 'sh_3', type: 'income', category: 'main_other', currency: 'AED', amount: 2300, date: '2026-12-28', note: 'Wallet — In Wallet', createdAt: '2026-12-28T10:02:00Z' },
      { id: 'sh_4', type: 'income', category: 'main_other', currency: 'AED', amount: 40000, date: '2026-11-15', note: 'HOME — 40K in Home', createdAt: '2026-11-15T10:00:00Z' }
    ];
    state.udhaars = [
      { id: 'ud_r1', type: 'receivable', currency: 'AED', person: 'Sajad', amount: 5000, settledAmount: 0, date: '2026-12-10', note: 'Loan', createdAt: '2026-12-10T10:00:00Z' },
      { id: 'ud_r2', type: 'receivable', currency: 'AED', person: 'Dipu', amount: 300, settledAmount: 0, date: '2026-12-23', note: 'Loan', createdAt: '2026-12-23T10:00:00Z' },
      { id: 'ud_r3', type: 'receivable', currency: 'AED', person: 'Sunny', amount: 200, settledAmount: 0, date: '2026-12-02', note: 'Gym Payment', createdAt: '2026-12-02T10:00:00Z' },
      { id: 'ud_r4', type: 'receivable', currency: 'AED', person: 'Aamir (Pending)', amount: 2250, settledAmount: 0, date: '2023-09-22', note: 'Total Pending Payment', createdAt: '2023-09-22T10:00:00Z' },
      { id: 'ud_r5', type: 'receivable', currency: 'AED', person: 'Aamir (Mobile + Transfer)', amount: 3325, settledAmount: 0, date: '2025-09-27', note: '1297 Mobile + 2028 Transfer', createdAt: '2025-09-27T10:00:00Z' },
      { id: 'ud_r6', type: 'receivable', currency: 'AED', person: 'Saleem (Pending)', amount: 1830, settledAmount: 0, date: '2026-12-01', note: 'Saleem Pending Payment', createdAt: '2026-12-01T10:00:00Z' },
      { id: 'ud_r7', type: 'receivable', currency: 'AED', person: 'Hammayun', amount: 1000, settledAmount: 0, date: '2026-12-06', note: 'Loan', createdAt: '2026-12-06T10:00:00Z' },
      { id: 'ud_r8', type: 'receivable', currency: 'AED', person: 'Ramzan', amount: 500, settledAmount: 0, date: '2026-08-01', note: 'Pending Payment', createdAt: '2026-08-01T10:00:00Z' },
      { id: 'ud_r9', type: 'receivable', currency: 'AED', person: 'Shahid Farman', amount: 300, settledAmount: 0, date: '2026-07-02', note: 'Extra Salary Payment', createdAt: '2026-07-02T10:00:00Z' },
      { id: 'ud_r10', type: 'receivable', currency: 'AED', person: 'Bilal', amount: 202, settledAmount: 0, date: '2025-09-02', note: 'Air Tickets', createdAt: '2025-09-02T10:00:00Z' },
      { id: 'ud_r11', type: 'receivable', currency: 'AED', person: 'Yasir', amount: 100, settledAmount: 0, date: '2026-08-23', note: 'Pending Payment', createdAt: '2026-08-23T10:00:00Z' },
      { id: 'ud_r12', type: 'receivable', currency: 'AED', person: 'Hassam', amount: 93, settledAmount: 0, date: '2025-11-13', note: 'Air Ticket & Airpad', createdAt: '2025-11-13T10:00:00Z' },
      { id: 'ud_p1', type: 'payable', currency: 'AED', person: 'NBD Credit Card', amount: 3938, settledAmount: 0, date: '2026-12-28', note: 'NBD CC', createdAt: '2026-12-28T10:00:00Z' },
      { id: 'ud_p2', type: 'payable', currency: 'AED', person: 'EI Credit Card', amount: 3503, settledAmount: 0, date: '2026-12-28', note: 'CC Payment', createdAt: '2026-12-28T10:01:00Z' },
      { id: 'ud_p3', type: 'payable', currency: 'AED', person: 'Mashreq Credit Card', amount: 7814, settledAmount: 0, date: '2026-12-28', note: 'Mashreq CC', createdAt: '2026-12-28T10:02:00Z' },
      { id: 'ud_p4', type: 'payable', currency: 'AED', person: 'RAK Credit Card', amount: 4444, settledAmount: 0, date: '2026-12-28', note: 'RAK CC Pending', createdAt: '2026-12-28T10:03:00Z' },
      { id: 'ud_p5', type: 'payable', currency: 'AED', person: 'Saleem (With Me)', amount: 1133, settledAmount: 0, date: '2026-12-28', note: '730 With Me + 403 Payment', createdAt: '2026-12-28T10:04:00Z' },
      { id: 'ud_p6', type: 'payable', currency: 'AED', person: 'Rawal', amount: 300, settledAmount: 0, date: '2025-10-18', note: 'Extra send', createdAt: '2025-10-18T10:00:00Z' },
      { id: 'ud_p7', type: 'payable', currency: 'AED', person: 'Asad', amount: 250, settledAmount: 0, date: '2026-12-28', note: 'Medical', createdAt: '2026-12-28T10:05:00Z' }
    ];
    state.khatas = [
      {
        id: 'kh_car',
        name: 'CAR S91363',
        icon: '🚗',
        currency: 'AED',
        entries: [
          { id: 'c_in1', type: 'in', amount: 1300, date: '2025-11-15', note: 'Oct 2025 Rent' },
          { id: 'c_in2', type: 'in', amount: 1300, date: '2025-12-15', note: 'Nov 2025 Rent' },
          { id: 'c_in3', type: 'in', amount: 1300, date: '2026-01-15', note: 'Dec 2025 Rent' },
          { id: 'c_in4', type: 'in', amount: 1400, date: '2026-02-15', note: 'Jan 2026 Rent' },
          { id: 'c_in5', type: 'in', amount: 1300, date: '2026-03-15', note: 'Feb 2026 Rent' },
          { id: 'c_in6', type: 'in', amount: 1300, date: '2026-04-14', note: 'March 2026 Rent' },
          { id: 'c_in7', type: 'in', amount: 1300, date: '2026-05-14', note: 'April 2026 Rent' },
          { id: 'c_in8', type: 'in', amount: 1300, date: '2026-06-11', note: 'May 2026 Rent' },
          { id: 'c_in9', type: 'in', amount: 1300, date: '2026-07-09', note: 'June 2026 Rent' },
          { id: 'c_in10', type: 'in', amount: 1300, date: '2026-08-13', note: 'July 2026 Rent' },
          { id: 'c_in11', type: 'in', amount: 1300, date: '2026-09-08', note: 'Aug 2026 Rent' },
          { id: 'c_in12', type: 'in', amount: 1300, date: '2026-10-13', note: 'Sep 2026 Rent' },
          { id: 'c_in13', type: 'in', amount: 1300, date: '2026-12-10', note: 'Nov 2026 Rent' },
          { id: 'c_o1', type: 'out', amount: 17100, date: '2025-09-08', note: 'Car Purchase' },
          { id: 'c_o2', type: 'out', amount: 700, date: '2025-10-08', note: 'Transfer' },
          { id: 'c_o3', type: 'out', amount: 1785, date: '2025-10-06', note: 'Insurance (2025)' },
          { id: 'c_o4', type: 'out', amount: 450, date: '2025-10-14', note: 'Passing, Recovery & Oil' },
          { id: 'c_o5', type: 'out', amount: 100, date: '2025-11-12', note: 'Salik' },
          { id: 'c_o6', type: 'out', amount: 90, date: '2025-12-24', note: 'Tyre Puncher & Alignment' },
          { id: 'c_o7', type: 'out', amount: 493, date: '2026-12-06', note: 'Oil Changes (All)' },
          { id: 'c_o8', type: 'out', amount: 442, date: '2026-07-01', note: 'Bount Press, Washing, Bearing' },
          { id: 'c_o9', type: 'out', amount: 551, date: '2026-07-06', note: 'Workshop Service' },
          { id: 'c_o10', type: 'out', amount: 273, date: '2026-09-05', note: 'Battery & Oil Change' },
          { id: 'c_o11', type: 'out', amount: 500, date: '2026-11-03', note: 'Tyre Change' },
          { id: 'c_o12', type: 'out', amount: 1785, date: '2026-11-04', note: 'Insurance (2026)' },
          { id: 'c_o13', type: 'out', amount: 420, date: '2026-11-04', note: 'RTA Renewal Fee' },
          { id: 'c_o14', type: 'out', amount: 255, date: '2026-11-04', note: 'Passing, Washing & Fuel' }
        ]
      },
      {
        id: 'kh_visa',
        name: 'Visa & PCC Hisab',
        icon: '🛂',
        currency: 'AED',
        entries: [
          { id: 'v_1', type: 'in', amount: 1800, date: '2026-04-20', note: 'Tanveer — Hussain Noor Visa Pending' },
          { id: 'v_2', type: 'in', amount: 650, date: '2026-04-22', note: 'Mizan — Advance for Visa Apply' },
          { id: 'v_3', type: 'in', amount: 370, date: '2026-12-17', note: 'Muhammad Faraz — PCC' },
          { id: 'v_4', type: 'out', amount: 1000, date: '2025-10-18', note: 'Visa Benefits (Tehseen & Fakhar)' },
          { id: 'v_5', type: 'out', amount: 500, date: '2026-01-12', note: 'Hamad — Old Visa 1st Instalment' },
          { id: 'v_6', type: 'out', amount: 160, date: '2026-01-12', note: 'Shaid Ur Rehman — ILOE Insurance' },
          { id: 'v_7', type: 'out', amount: 220, date: '2026-12-17', note: 'Muhammad Aamir — PCC' },
          { id: 'v_8', type: 'out', amount: 130, date: '2026-12-22', note: 'Kamran — PCC' }
        ]
      },
      {
        id: 'kh_sds',
        name: 'SDS & Partners',
        icon: '👤',
        currency: 'AED',
        entries: [
          { id: 's_1', type: 'in', amount: 584, date: '2026-12-12', note: 'SDS Total Balance' },
          { id: 's_2', type: 'out', amount: 600, date: '2026-12-28', note: 'Overstay Fine (Aamir & Shanwar)' },
          { id: 's_3', type: 'out', amount: 7500, date: '2026-12-18', note: 'Balance With Me (Shanwar, Faraz, Amir, Kamran)' },
          { id: 's_4', type: 'out', amount: 30, date: '2026-12-05', note: 'FMDS Total Sheet Payment' }
        ]
      }
    ];
    saveState();
    renderAll();
    switchTab('khatas');
    showToast('✅ 2026 Sheet Loaded & Synced!');
  }

  function bindKhataEvents() {
    document.getElementById('newKhataBtn').addEventListener('click', openKhataModal);
    document.getElementById('backToKhatasBtn').addEventListener('click', () => {
      activeKhataId = null;
      renderKhatas();
    });
    document.getElementById('kdAddInBtn').addEventListener('click', () => openKhataEntryModal('in'));
    document.getElementById('kdAddOutBtn').addEventListener('click', () => openKhataEntryModal('out'));
    document.getElementById('downloadSampleCsvBtn').addEventListener('click', () => {
      const sample = [
        'Date,Type,Category,Currency,Amount,Note',
        `${todayISO()},income,salary,AED,5000,Monthly Salary`,
        `${todayISO()},outsource,freelance,AED,1200,Side Project`,
        `${todayISO()},expense,food,AED,45,Lunch & Tea`,
        `${todayISO()},expense,groceries,PKR,3500,Home Ration`
      ].join('\n');
      downloadFile('hisab-kitab-sample-format.csv', sample, 'text/csv;charset=utf-8;');
      showToast(t('csvToast'));
    });

    document.querySelectorAll('#khataEntryTypeSeg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => setKhataEntryType(btn.dataset.keType));
    });

    document.getElementById('khataCardsList').addEventListener('click', (e) => {
      const card = e.target.closest('[data-open-khata]');
      if (!card) return;
      activeKhataId = card.getAttribute('data-open-khata');
      renderKhatas();
    });

    document.getElementById('khataForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('khataNameInput').value.trim();
      if (!name) return;
      const newK = {
        id: 'kh_' + Date.now(),
        name,
        icon: document.getElementById('khataIconSelect').value,
        currency: normCur(document.getElementById('khataCurSelect').value),
        entries: []
      };
      state.khatas.unshift(newK);
      activeKhataId = newK.id;
      saveState();
      closeModal('khataModal');
      renderAll();
      showToast(t('savedToast'));
    });

    document.getElementById('khataEntryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const k = state.khatas.find((x) => x.id === activeKhataId);
      if (!k) return;
      const keId = document.getElementById('keId').value;
      const amount = parseFloat(document.getElementById('keAmount').value);
      const date = document.getElementById('keDate').value || todayISO();
      const note = document.getElementById('keNote').value.trim();
      const remarks = document.getElementById('keRemarks').value.trim();
      if (!amount || amount <= 0) return;

      if (keId) {
        const idx = (k.entries || []).findIndex((x) => x.id === keId);
        if (idx !== -1) {
          const prev = k.entries[idx];
          k.entries[idx] = { ...prev, type: currentKhataEntryType, amount, date, note, remarks };
          logAudit(`Edited (${k.name})`, `${formatMoney(prev.amount, k.currency)} → ${formatMoney(amount, k.currency)} — ${note}`);
        }
      } else {
        k.entries.push({
          id: 'ke_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
          type: currentKhataEntryType,
          amount,
          date,
          note,
          remarks
        });
        logAudit(`Khata (${k.name})`, `${currentKhataEntryType === 'in' ? '+' : '-'}${formatMoney(amount, k.currency)} — ${note}${remarks ? ' (' + remarks + ')' : ''}`);
      }
      saveState();
      closeModal('khataEntryModal');
      renderAll();
      showToast(t('savedToast'));
    });

    document.getElementById('khataTableBody').addEventListener('click', (e) => {
      const editId = e.target.getAttribute('data-edit-ke');
      if (editId) {
        const k = state.khatas.find((x) => x.id === activeKhataId);
        const entry = k?.entries?.find((x) => x.id === editId);
        if (entry) openKhataEntryModal(entry.type, entry);
        return;
      }
      const delId = e.target.getAttribute('data-del-ke');
      if (!delId) return;
      const k = state.khatas.find((x) => x.id === activeKhataId);
      if (!k) return;
      if (confirm(t('confirmDelete'))) {
        const oldE = k.entries.find((x) => x.id === delId);
        k.entries = k.entries.filter((x) => x.id !== delId);
        if (oldE) logAudit(`Deleted (${k.name})`, `${formatMoney(oldE.amount, k.currency)} — ${oldE.note}`);
        saveState();
        renderAll();
        showToast(t('deletedToast'));
      }
    });

    document.getElementById('delKhataBtn').addEventListener('click', () => {
      if (confirm('Delete this entire Khata sheet?')) {
        state.khatas = state.khatas.filter((x) => x.id !== activeKhataId);
        activeKhataId = null;
        saveState();
        renderAll();
        showToast(t('deletedToast'));
      }
    });

    document.getElementById('kdShareBtn').addEventListener('click', async () => {
      const k = state.khatas.find((x) => x.id === activeKhataId);
      if (!k) return;
      const text = buildKhataShareText(k);
      if (window.AndroidBridge && typeof window.AndroidBridge.shareText === 'function') {
        window.AndroidBridge.shareText(k.name, text);
      } else if (navigator.share) {
        try { await navigator.share({ title: k.name, text }); } catch {}
      } else {
        try {
          await navigator.clipboard.writeText(text);
          showToast('Sheet summary copied! Paste in WhatsApp');
        } catch {
          showToast(text.slice(0, 80));
        }
      }
    });

    document.getElementById('kdExportCsvBtn').addEventListener('click', () => {
      const k = state.khatas.find((x) => x.id === activeKhataId);
      if (!k) return;
      const rows = (k.entries || []).map((e) => [
        e.date,
        `"${String(e.note || '').replace(/"/g, '""')}"`,
        `"${String(e.remarks || '').replace(/"/g, '""')}"`,
        e.type === 'in' ? e.amount : '',
        e.type === 'out' ? e.amount : ''
      ]);
      const csv = ['Date,Item / Title,Remarks,Kamaya (+),Laga (-)', ...rows.map((r) => r.join(','))].join('\n');
      const slug = k.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      downloadFile(`${slug}-sheet-${todayISO()}.csv`, csv, 'text/csv;charset=utf-8;');
      showToast(t('csvToast'));
    });
  }

  function bindNewFeatureEvents() {
    // Bell & Payment Reminders Modal
    document.getElementById('bellBtn')?.addEventListener('click', () => {
      renderDueReminders();
      document.getElementById('remindersModal').classList.remove('hidden');
    });
    document.getElementById('enableNotifBtn')?.addEventListener('click', async () => {
      if (!('Notification' in window)) { showToast('Notifications not supported on this browser'); return; }
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        showToast('🔔 Payment reminders ON!');
        localStorage.removeItem('hk_notified_' + todayISO());
        renderDueReminders();
      } else {
        showToast('Notification permission denied');
      }
    });
    document.getElementById('remindersModalList')?.addEventListener('click', (e) => {
      const sid = e.target.getAttribute('data-settle-partial');
      if (sid) {
        closeModal('remindersModal');
        openSettleModal(sid);
      }
    });

    // Home Accounts (UAE & Pakistan)
    document.getElementById('accCurTabs')?.addEventListener('click', (e) => {
      const c = e.target.getAttribute('data-acur');
      if (!c) return;
      accCurFilter = c;
      document.querySelectorAll('#accCurTabs .chip').forEach((b) => b.classList.toggle('active', b.dataset.acur === c));
      renderAccounts();
    });
    document.getElementById('addAccountBtn')?.addEventListener('click', () => openAccountBalModal(null));
    document.querySelectorAll('#accCurrencyToggle .cur-btn').forEach((b) => {
      b.addEventListener('click', () => setAccCurrency(b.dataset.accCur));
    });
    document.getElementById('homeAccountsList')?.addEventListener('click', (e) => {
      const id = e.target.getAttribute('data-edit-acc');
      if (!id) return;
      const acc = (state.accounts || []).find((x) => x.id === id);
      if (acc) openAccountBalModal(acc);
    });
    document.getElementById('homeDueAlerts')?.addEventListener('click', (e) => {
      if (e.target.id === 'openRemindersFromHome') {
        renderDueReminders();
        document.getElementById('remindersModal').classList.remove('hidden');
      }
    });
    document.getElementById('accountBalForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const id = document.getElementById('accId').value;
      const name = document.getElementById('accName').value.trim();
      const balance = parseFloat(document.getElementById('accBalance').value) || 0;
      const date = document.getElementById('accDate').value || todayISO();
      const remarks = document.getElementById('accRemarks').value.trim();
      if (!name) return;
      if (!Array.isArray(state.accounts)) state.accounts = [];
      if (id) {
        const idx = state.accounts.findIndex((x) => x.id === id);
        if (idx !== -1) {
          const prev = state.accounts[idx];
          state.accounts[idx] = { ...prev, name, currency: currentAccCurrency, balance, date, remarks };
          logAudit('Account Updated', `${name}: ${formatMoney(prev.balance, prev.currency)} → ${formatMoney(balance, currentAccCurrency)}`);
        }
      } else {
        state.accounts.push({
          id: 'acc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5),
          name,
          currency: currentAccCurrency,
          balance,
          date,
          remarks
        });
        logAudit('Account Added', `${name}: ${formatMoney(balance, currentAccCurrency)}`);
      }
      saveState();
      closeModal('accountBalModal');
      renderAll();
      showToast('✅ Account updated!');
    });
    document.getElementById('delAccBtn')?.addEventListener('click', () => {
      const id = document.getElementById('accId').value;
      if (!id || !confirm('Delete this account?')) return;
      state.accounts = (state.accounts || []).filter((x) => x.id !== id);
      saveState();
      closeModal('accountBalModal');
      renderAll();
      showToast(t('deletedToast'));
    });

    // Udhaar Country Switcher (All / UAE AED / Pakistan PKR)
    document.getElementById('udhaarCountryTabs')?.addEventListener('click', (e) => {
      const c = e.target.getAttribute('data-ucur');
      if (!c) return;
      udhaarCountryCur = c;
      document.querySelectorAll('#udhaarCountryTabs .chip').forEach((b) => b.classList.toggle('active', b.dataset.ucur === c));
      renderUdhaar();
    });
  }

  bindEvents();
  bindCloudEvents();
  bindKhataEvents();
  bindNewFeatureEvents();
  renderAll();
  updateCloudUI();
  initFirebaseIfConfigured();
})();
