// Global variables
let stockItems = [];
let categories = [];
let reports = [];
let stockHistory = [];
let currentLanguage = 'en';
let currentCurrency = '₹';
let taxRate = 0;
let discountRate = 0;
let editingItemId = null;
let isViewingReport = false;
let currentReportId = null;
let sortConfig = { key: null, direction: 'asc' };
let confirmCallback = null;
let html5QrCodeInstance = null;
let isScannerRunning = false;
let selectedItemIds = new Set();
let saleCart = [];
let currentAccent = 'indigo';
let isCompactTable = false;
let currentUiMode = 'pro';
let isLargeText = false;
let isSoundEnabled = true;

const PRESET_CATEGORIES = {
    en: ['Kirana / Grocery', 'Dairy', 'Snacks', 'Beverages', 'Electronics', 'Medicines', 'Stationery', 'Hardware'],
    gu: ['કરિયાણું', 'ડેરી', 'નાસ્તો', 'પીણાં', 'ઇલેક્ટ્રોનિક્સ', 'દવાઓ', 'સ્ટેશનરી', 'હાર્ડવેર'],
    hi: ['किराना', 'डेयरी', 'नाश्ता', 'पेय पदार्थ', 'इलेक्ट्रॉनिक्स', 'दवाइयाँ', 'स्टेशनरी', 'हार्डवेयर']
};

const ACCENT_THEMES = {
    indigo: { primary: '#4f46e5', dark: '#4338ca', soft: 'rgba(79, 70, 229, 0.12)' },
    teal: { primary: '#0d9488', dark: '#0f766e', soft: 'rgba(13, 148, 136, 0.12)' },
    emerald: { primary: '#059669', dark: '#047857', soft: 'rgba(5, 150, 105, 0.12)' },
    rose: { primary: '#e11d48', dark: '#be123c', soft: 'rgba(225, 29, 72, 0.12)' },
    amber: { primary: '#d97706', dark: '#b45309', soft: 'rgba(217, 119, 6, 0.12)' }
};

// DOM Elements
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const mainContent = document.getElementById('mainContent');
const closeSidebarBtn = document.getElementById('closeSidebar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;
const shopNameInput = document.getElementById('shopName');
const currencySelect = document.getElementById('currencySelect');
const taxRateInput = document.getElementById('taxRate');
const discountRateInput = document.getElementById('discountRate');
const accentColorSelect = document.getElementById('accentColorSelect');
const exportFilteredOnly = document.getElementById('exportFilteredOnly');
const selectAllRows = document.getElementById('selectAllRows');
const bulkActionsBar = document.getElementById('bulkActionsBar');
const bulkSelectedCount = document.getElementById('bulkSelectedCount');
const bulkCategorySelect = document.getElementById('bulkCategorySelect');
const categorySelect = document.getElementById('categorySelect');
const quickAddCategoryInput = document.getElementById('quickAddCategory');
const quickAddCategoryBtn = document.getElementById('quickAddCategoryBtn');
const stockForm = document.getElementById('stockForm');
const stockTable = document.getElementById('stockTable');
const stockTableFoot = document.getElementById('stockTableFoot');
const emptyState = document.getElementById('emptyState');
const reportList = document.getElementById('reportList');
const saveReportModal = document.getElementById('saveReportModal');
const editItemModal = document.getElementById('editItemModal');
const editCategory = document.getElementById('editCategory');
const pdfOptions = document.getElementById('pdfOptions');
const backButton = document.getElementById('backButton');
const searchInput = document.getElementById('searchInput');
const tableSearchInput = document.getElementById('tableSearchInput');
const filterCategory = document.getElementById('filterCategory');
const filterStatus = document.getElementById('filterStatus');
const updateReportBtn = document.getElementById('updateReportBtn');
const viewingBadge = document.getElementById('viewingBadge');
const viewingReportName = document.getElementById('viewingReportName');
const extraFieldsPanel = document.getElementById('extraFieldsPanel');
const toggleExtraFieldsBtn = document.getElementById('toggleExtraFieldsBtn');
const analyticsBody = document.getElementById('analyticsBody');
const toggleAnalyticsBtn = document.getElementById('toggleAnalyticsBtn');
const toastContainer = document.getElementById('toastContainer');

// Translations
const translations = {
    en: {
        appTitle: "Stock Management",
        shopName: "Shop Name",
        shopNamePlaceholder: "Your Shop Name",
        language: "Language",
        currency: "Currency",
        taxRate: "Tax / GST (%)",
        discountRate: "Discount (%)",
        addNewStock: "Add New Stock",
        category: "Category",
        categorySection: "Category Selection",
        manageCategories: "Manage Categories",
        productName: "Product Name",
        quantity: "Quantity",
        unit: "Unit",
        price: "Price",
        total: "Total",
        addStock: "Add Stock",
        moreDetails: "More Details (SKU, Alert, Supplier)",
        scanBarcode: "Scan Barcode",
        stockList: "Stock List",
        clearList: "Clear List",
        actions: "Actions",
        exportToExcel: "Export to Excel",
        importExcel: "Import Excel/CSV",
        printReport: "Print Report",
        exportToPDF: "Export to PDF",
        saveReport: "Save Report",
        updateReport: "Update Report",
        edit: "Edit",
        delete: "Delete",
        duplicate: "Duplicate",
        view: "View",
        noItems: "No stock items added yet",
        noMatches: "No matching items found for current filters",
        confirmDelete: "Are you sure you want to delete this item?",
        confirmDeleteReport: "Are you sure you want to delete this report?",
        confirmClearList: "Are you sure you want to clear all stock items from the current list?",
        selectCategory: "Select Category",
        allCategories: "All Categories",
        allStatus: "All Stock Status",
        inStock: "In Stock",
        lowStock: "Low Stock",
        outOfStock: "Out of Stock",
        expiringSoon: "Expiring Soon",
        expired: "Expired",
        newCategory: "Add New Category",
        savedReports: "Saved Reports",
        reportName: "Report Name",
        cancel: "Cancel",
        save: "Save",
        update: "Update",
        editItem: "Edit Item",
        generatePDF: "Generate PDF",
        unicodePdf: "Unicode Print / PDF",
        backToNewEntry: "Back to New Entry",
        quickAdd: "Add",
        searchReports: "Search reports...",
        searchProducts: "Search product, SKU, supplier...",
        kpiProducts: "Total Products",
        kpiUnits: "Total Quantity",
        kpiValue: "Total Stock Value",
        kpiLowStock: "Low / Out Stock",
        kpiCategories: "Categories",
        analyticsTitle: "Category Breakdown",
        subtotal: "Subtotal",
        discount: "Discount",
        tax: "Tax / GST",
        grandTotal: "Grand Total"
    },
    gu: {
        appTitle: "સ્ટોક મેનેજમેન્ટ",
        shopName: "દુકાનનું નામ",
        shopNamePlaceholder: "તમારી દુકાનનું નામ",
        language: "ભાષા",
        currency: "ચલણ",
        taxRate: "ટેક્સ / GST (%)",
        discountRate: "ડિસ્કાઉન્ટ (%)",
        addNewStock: "નવો સ્ટોક ઉમેરો",
        category: "વર્ગ/Category",
        categorySection: "વર્ગ પસંદગી",
        manageCategories: "વર્ગો સંચાલિત કરો",
        productName: "ઉત્પાદન નામ/Product Name",
        quantity: "જથ્થો/Quantity",
        unit: "એકમ",
        price: "કિંમત/Price",
        total: "કુલ/Total",
        addStock: "સ્ટોક ઉમેરો",
        moreDetails: "વધુ વિગતો (SKU, એલર્ટ, સપ્લાયર)",
        scanBarcode: "બારકોડ સ્કેન કરો",
        stockList: "સ્ટોક યાદી",
        clearList: "યાદી સાફ કરો",
        actions: "ક્રિયાઓ",
        exportToExcel: "એક્સેલમાં નિકાસ કરો",
        importExcel: "Excel/CSV આયાત કરો",
        printReport: "અહેવાલ છાપો",
        exportToPDF: "PDF માં નિકાસ કરો",
        saveReport: "અહેવાલ સાચવો",
        updateReport: "અહેવાલ અપડેટ કરો",
        edit: "સંપાદિત કરો",
        delete: "કાઢી નાખો",
        duplicate: "નકલ બનાવો",
        view: "જુઓ",
        noItems: "હજી સુધી કોઈ સ્ટોક આઇટમ ઉમેરવામાં આવ્યા નથી",
        noMatches: "વર્તમાન ફિલ્ટર મુજબ કોઈ આઇટમ મળી નથી",
        confirmDelete: "શું તમે ખરેખર આ આઇટમ કાઢી નાખવા માંગો છો?",
        confirmDeleteReport: "શું તમે ખરેખર આ અહેવાલ કાઢી નાખવા માંગો છો?",
        confirmClearList: "શું તમે ખરેખર વર્તમાન યાદીમાંથી બધા સ્ટોક આઇટમ સાફ કરવા માંગો છો?",
        selectCategory: "વર્ગ પસંદ કરો",
        allCategories: "બધા વર્ગો",
        allStatus: "બધી સ્ટોક સ્થિતિ",
        inStock: "સ્ટોકમાં છે",
        lowStock: "ઓછો સ્ટોક",
        outOfStock: "સ્ટોક સમાપ્ત",
        expiringSoon: "ટૂંક સમયમાં સમાપ્ત",
        expired: "સમાપ્ત થયેલ",
        newCategory: "નવો વર્ગ ઉમેરો",
        savedReports: "સાચવેલા અહેવાલો",
        reportName: "અહેવાલ નામ",
        cancel: "રદ કરો",
        save: "સાચવો",
        update: "અપડેટ કરો",
        editItem: "આઇટમ સંપાદિત કરો",
        generatePDF: "PDF બનાવો",
        unicodePdf: "યુનિકોડ પ્રિન્ટ / PDF",
        backToNewEntry: "નવી એન્ટ્રી પર પાછા જાઓ",
        quickAdd: "ઉમેરો",
        searchReports: "અહેવાલો શોધો...",
        searchProducts: "ઉત્પાદન, SKU, સપ્લાયર શોધો...",
        kpiProducts: "કુલ ઉત્પાદનો",
        kpiUnits: "કુલ જથ્થો",
        kpiValue: "કુલ સ્ટોક મૂલ્ય",
        kpiLowStock: "ઓછો / ખાલી સ્ટોક",
        kpiCategories: "વર્ગો",
        analyticsTitle: "વર્ગ મુજબ વિગત",
        subtotal: "પેટા કુલ",
        discount: "ડિસ્કાઉન્ટ",
        tax: "ટેક્સ / GST",
        grandTotal: "કુલ રકમ"
    },
    hi: {
        appTitle: "स्टॉक प्रबंधन",
        shopName: "दुकान का नाम",
        shopNamePlaceholder: "आपकी दुकान का नाम",
        language: "भाषा",
        currency: "मुद्रा",
        taxRate: "टैक्स / GST (%)",
        discountRate: "छूट (%)",
        addNewStock: "नया स्टॉक जोड़ें",
        category: "श्रेणी/Category",
        categorySection: "श्रेणी चयन",
        manageCategories: "श्रेणियां प्रबंधित करें",
        productName: "उत्पाद का नाम/Product Name",
        quantity: "मात्रा/Quantity",
        unit: "इकाई",
        price: "मूल्य/Price",
        total: "कुल/Total",
        addStock: "स्टॉक जोड़ें",
        moreDetails: "अधिक विवरण (SKU, अलर्ट, सप्लायर)",
        scanBarcode: "बारकोड स्कैन करें",
        stockList: "स्टॉक सूची",
        clearList: "सूची साफ़ करें",
        actions: "कार्रवाई",
        exportToExcel: "एक्सेल में निर्यात करें",
        importExcel: "Excel/CSV आयात करें",
        printReport: "रिपोर्ट प्रिंट करें",
        exportToPDF: "PDF में निर्यात करें",
        saveReport: "रिपोर्ट सहेजें",
        updateReport: "रिपोर्ट अपडेट करें",
        edit: "संपादित करें",
        delete: "हटाएं",
        duplicate: "डुप्लिकेट",
        view: "देखें",
        noItems: "अभी तक कोई स्टॉक आइटम नहीं जोड़ा गया है",
        noMatches: "वर्तमान फ़िल्टर के लिए कोई मिलान आइटम नहीं मिला",
        confirmDelete: "क्या आप वाकई इस आइटम को हटाना चाहते हैं?",
        confirmDeleteReport: "क्या आप वाकई इस रिपोर्ट को हटाना चाहते हैं?",
        confirmClearList: "क्या आप वाकई वर्तमान सूची से सभी स्टॉक आइटम हटाना चाहते हैं?",
        selectCategory: "श्रेणी चुनें",
        allCategories: "सभी श्रेणियां",
        allStatus: "सभी स्टॉक स्थिति",
        inStock: "स्टॉक में है",
        lowStock: "कम स्टॉक",
        outOfStock: "स्टॉक समाप्त",
        expiringSoon: "जल्द समाप्त होने वाला",
        expired: "समय सीमा समाप्त",
        newCategory: "नई श्रेणी जोड़ें",
        savedReports: "सहेजी गई रिपोर्ट",
        reportName: "रिपोर्ट का नाम",
        cancel: "रद्द करें",
        save: "सहेजें",
        update: "अपडेट करें",
        editItem: "आइटम संपादित करें",
        generatePDF: "PDF बनाएं",
        unicodePdf: "यूनिकोड प्रिंट / PDF",
        backToNewEntry: "नई एंट्री पर वापस जाएं",
        quickAdd: "जोड़ें",
        searchReports: "रिपोर्ट खोजें...",
        searchProducts: "उत्पाद, SKU, सप्लायर खोजें...",
        kpiProducts: "कुल उत्पाद",
        kpiUnits: "कुल मात्रा",
        kpiValue: "कुल स्टॉक मूल्य",
        kpiLowStock: "कम / खाली स्टॉक",
        kpiCategories: "श्रेणियां",
        analyticsTitle: "श्रेणीवार विवरण",
        subtotal: "उप-कुल",
        discount: "छूट",
        tax: "टैक्स / GST",
        grandTotal: "कुल योग"
    }
};

// Utility Helpers
function t(key) {
    return translations[currentLanguage]?.[key] || translations.en[key] || key;
}

function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function formatMoney(amount, forPdf = false) {
    const num = Number(amount) || 0;
    let symbol = currentCurrency || '₹';
    if (forPdf && symbol === '₹') {
        symbol = 'Rs. ';
    } else if (forPdf && symbol === 'AED') {
        symbol = 'AED ';
    } else if (symbol === 'AED') {
        symbol = 'AED ';
    }
    return `${symbol}${num.toFixed(2)}`;
}

function showToast(message, type = 'info', onUndo = null) {
    if (!toastContainer) return;
    const iconMap = {
        success: 'fa-check-circle',
        error: 'fa-circle-exclamation',
        warning: 'fa-triangle-exclamation',
        info: 'fa-circle-info'
    };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<i class="fas ${iconMap[type] || iconMap.info}"></i><span>${escapeHtml(message)}</span>`;

    let timerId = null;
    const dismiss = () => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(30px)';
        setTimeout(() => toast.remove(), 250);
    };

    if (typeof onUndo === 'function') {
        const undoBtn = document.createElement('button');
        undoBtn.type = 'button';
        undoBtn.className = 'toast-undo-btn';
        undoBtn.textContent = 'Undo';
        undoBtn.addEventListener('click', () => {
            clearTimeout(timerId);
            onUndo();
            dismiss();
        });
        toast.appendChild(undoBtn);
    }

    toastContainer.appendChild(toast);
    timerId = setTimeout(dismiss, onUndo ? 6000 : 3200);
}

function createStockSnapshot() {
    return {
        items: stockItems.map(i => ({ ...i })),
        cats: [...categories]
    };
}

function restoreStockSnapshot(snapshot, label) {
    if (!snapshot) return;
    stockItems = snapshot.items.map(i => ({ ...i }));
    categories = [...snapshot.cats];
    selectedItemIds.clear();
    saveToLocalStorage();
    updateCategorySelect();
    renderStockItems();
    logHistory('UNDO', `Undid: ${label}`);
    showToast(`Restored: ${label}`, 'success');
}

function applyAccentColor(accentName) {
    const theme = ACCENT_THEMES[accentName] || ACCENT_THEMES.indigo;
    currentAccent = ACCENT_THEMES[accentName] ? accentName : 'indigo';
    document.documentElement.style.setProperty('--primary', theme.primary);
    document.documentElement.style.setProperty('--primary-dark', theme.dark);
    document.documentElement.style.setProperty('--primary-soft', theme.soft);
    if (accentColorSelect) accentColorSelect.value = currentAccent;
}

function applyTableDensity(compact) {
    isCompactTable = Boolean(compact);
    document.body.classList.toggle('compact-table', isCompactTable);
}

function showConfirm(message, onConfirm, title = 'Confirm Action') {
    const modal = document.getElementById('confirmModal');
    document.getElementById('confirmModalTitle').textContent = title;
    document.getElementById('confirmModalMessage').textContent = message;
    confirmCallback = onConfirm;
    modal.classList.add('active');
}

function closeConfirmModal() {
    document.getElementById('confirmModal').classList.remove('active');
    confirmCallback = null;
}

function logHistory(type, description) {
    const entry = {
        id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
        type,
        description,
        timestamp: new Date().toLocaleString()
    };
    stockHistory.unshift(entry);
    if (stockHistory.length > 200) {
        stockHistory = stockHistory.slice(0, 200);
    }
    saveToLocalStorage();
}

function isOutOfStock(item) {
    return Number(item.quantity) <= 0;
}

function isLowStock(item) {
    if (isOutOfStock(item)) return false;
    if (item.minStock === null || item.minStock === undefined || item.minStock === '') return false;
    return Number(item.quantity) <= Number(item.minStock);
}

function isExpired(item) {
    if (!item.expiryDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exp = new Date(item.expiryDate + 'T00:00:00');
    return exp < today;
}

function isExpiringSoon(item, days = 7) {
    if (!item.expiryDate || isExpired(item)) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const exp = new Date(item.expiryDate + 'T00:00:00');
    const diffDays = (exp - today) / (1000 * 60 * 60 * 24);
    return diffDays >= 0 && diffDays <= days;
}

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    loadFromLocalStorage();
    updateCategorySelect();
    renderStockItems();
    renderReports();
    checkEmptyState();
    updateViewingUI();

    // Set initial language & UI preferences
    document.getElementById('language').value = currentLanguage;
    currencySelect.value = currentCurrency;
    taxRateInput.value = taxRate;
    discountRateInput.value = discountRate;
    applyAccentColor(currentAccent);
    applyTableDensity(isCompactTable);
    applyUiMode(currentUiMode);
    applyLargeTextMode(isLargeText);
    applySoundSetting(isSoundEnabled);
    changeLanguage();

    // Register Service Worker if served over HTTP/HTTPS (auto-refresh once when an updated SW activates)
    if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
        const hadController = Boolean(navigator.serviceWorker.controller);
        let reloadedForSw = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (hadController && !reloadedForSw) {
                reloadedForSw = true;
                window.location.reload();
            }
        });
        navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then((reg) => {
            reg.update().catch(() => {});
        }).catch(() => {});
    }
});

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    htmlElement.setAttribute('data-theme', newTheme);

    themeToggle.innerHTML = newTheme === 'light'
        ? '<i class="fas fa-moon"></i>'
        : '<i class="fas fa-sun"></i>';

    localStorage.setItem('theme', newTheme);
});

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    htmlElement.setAttribute('data-theme', savedTheme);
    themeToggle.innerHTML = savedTheme === 'light'
        ? '<i class="fas fa-moon"></i>'
        : '<i class="fas fa-sun"></i>';
}

// Shop & Billing Settings Listeners
shopNameInput.addEventListener('input', () => {
    saveToLocalStorage();
});

currencySelect.addEventListener('change', () => {
    currentCurrency = currencySelect.value;
    saveToLocalStorage();
    renderStockItems();
});

taxRateInput.addEventListener('input', () => {
    taxRate = Math.max(0, Math.min(100, parseFloat(taxRateInput.value) || 0));
    saveToLocalStorage();
    renderStockItems();
});

discountRateInput.addEventListener('input', () => {
    discountRate = Math.max(0, Math.min(100, parseFloat(discountRateInput.value) || 0));
    saveToLocalStorage();
    renderStockItems();
});

accentColorSelect.addEventListener('change', () => {
    applyAccentColor(accentColorSelect.value);
    saveToLocalStorage();
});

document.getElementById('densityToggleBtn').addEventListener('click', () => {
    applyTableDensity(!isCompactTable);
    saveToLocalStorage();
    showToast(isCompactTable ? 'Compact table view enabled.' : 'Comfortable table view enabled.', 'info');
});

document.getElementById('uiModeToggleBtn').addEventListener('click', () => {
    const next = currentUiMode === 'simple' ? 'pro' : 'simple';
    applyUiMode(next);
    saveToLocalStorage();
    showToast(next === 'simple' ? 'Simple Easy View enabled.' : 'Full Pro View enabled.', 'info');
});

document.getElementById('largeTextBtn').addEventListener('click', () => {
    applyLargeTextMode(!isLargeText);
    saveToLocalStorage();
    showToast(isLargeText ? 'Big Text mode enabled.' : 'Standard text size restored.', 'info');
});

document.getElementById('soundToggleBtn').addEventListener('click', () => {
    applySoundSetting(!isSoundEnabled);
    saveToLocalStorage();
    if (isSoundEnabled) playFeedbackBeep(740, 0.07);
    showToast(isSoundEnabled ? 'Sound chime enabled.' : 'Sound chime muted.', 'info');
});

// Sidebar toggle
mobileMenuToggle.addEventListener('click', () => {
    sidebar.classList.add('active');
    sidebarOverlay.classList.add('active');
});

closeSidebarBtn.addEventListener('click', () => {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
});

sidebarOverlay.addEventListener('click', () => {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
});

// Back button functionality
backButton.addEventListener('click', () => {
    resetToNewEntry();
});

// Toggle extra fields & analytics
toggleExtraFieldsBtn.addEventListener('click', () => {
    const visible = extraFieldsPanel.style.display !== 'none';
    extraFieldsPanel.style.display = visible ? 'none' : 'flex';
});

toggleAnalyticsBtn.addEventListener('click', () => {
    const isHidden = analyticsBody.style.display === 'none';
    analyticsBody.style.display = isHidden ? 'block' : 'none';
    toggleAnalyticsBtn.innerHTML = isHidden
        ? '<i class="fas fa-chevron-up"></i>'
        : '<i class="fas fa-chevron-down"></i>';
    localStorage.setItem('analyticsCollapsed', String(!isHidden));
});

// Toggle PDF options
function togglePdfOptions() {
    pdfOptions.style.display = pdfOptions.style.display === 'none' ? 'block' : 'none';
}

// Add new category from quick add (click + Enter key)
function handleQuickAddCategory() {
    const categoryName = quickAddCategoryInput.value.trim();
    if (!categoryName) {
        showToast('Please enter a category name.', 'warning');
        return;
    }
    const added = addCategory(categoryName);
    quickAddCategoryInput.value = '';
    setTimeout(() => {
        categorySelect.value = categoryName;
    }, 50);
    if (added) {
        showToast(`Category "${categoryName}" added.`, 'success');
    } else {
        showToast(`Category "${categoryName}" selected.`, 'info');
    }
}

quickAddCategoryBtn.addEventListener('click', handleQuickAddCategory);
quickAddCategoryInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        handleQuickAddCategory();
    }
});

// Add stock item
stockForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const category = categorySelect.value;
    const productName = document.getElementById('productName').value.trim();
    const quantity = parseInt(document.getElementById('quantity').value, 10);
    const price = parseFloat(document.getElementById('price').value);
    const unit = document.getElementById('unitSelect').value || 'pcs';
    const costPriceRaw = document.getElementById('costPrice').value;
    const costPrice = costPriceRaw !== '' ? Math.max(0, parseFloat(costPriceRaw)) : null;
    const location = document.getElementById('productLocation').value.trim();
    const sku = document.getElementById('productSku').value.trim();
    const minStockVal = document.getElementById('minStock').value;
    const minStock = minStockVal !== '' ? Math.max(0, parseInt(minStockVal, 10)) : null;
    const supplier = document.getElementById('supplierName').value.trim();
    const expiryDate = document.getElementById('expiryDate').value;
    const notes = document.getElementById('productNotes').value.trim();

    if (!category) {
        showToast('Please select a category.', 'warning');
        return;
    }
    if (!productName || isNaN(quantity) || quantity < 0 || isNaN(price) || price < 0) {
        showToast('Please enter valid product name, quantity, and price.', 'error');
        return;
    }

    const outcome = addStockItem(category, productName, quantity, price, {
        unit,
        costPrice,
        location,
        sku,
        minStock,
        supplier,
        expiryDate,
        notes
    });

    stockForm.reset();
    document.getElementById('unitSelect').value = 'pcs';
    categorySelect.value = category;
    updateLiveItemPreview();
    document.getElementById('productName').focus();
    playFeedbackBeep(680, 0.08);
    if (outcome === 'merged') {
        showToast(`Merged +${quantity} ${unit} into existing "${productName}".`, 'success');
    } else {
        showToast(`Added "${productName}" (${quantity} ${unit}).`, 'success');
    }
});

// Live preview & Pack Calculator
document.getElementById('quantity').addEventListener('input', updateLiveItemPreview);
document.getElementById('price').addEventListener('input', updateLiveItemPreview);
document.getElementById('unitSelect').addEventListener('change', updateLiveItemPreview);

document.getElementById('packCalcToggleBtn').addEventListener('click', () => {
    const panel = document.getElementById('packCalcPanel');
    panel.style.display = panel.style.display === 'none' ? 'flex' : 'none';
});

document.getElementById('applyPackCalcBtn').addEventListener('click', () => {
    const totalPack = parseFloat(document.getElementById('packTotalPrice').value);
    const units = parseFloat(document.getElementById('packUnitCount').value);
    if (isNaN(totalPack) || totalPack < 0 || isNaN(units) || units <= 0) {
        showToast('Enter valid pack price and piece count.', 'warning');
        return;
    }
    const unitPrice = (totalPack / units).toFixed(2);
    document.getElementById('price').value = unitPrice;
    document.getElementById('packCalcPanel').style.display = 'none';
    updateLiveItemPreview();
    showToast(`Set unit price to ${formatMoney(unitPrice)}.`, 'success');
});

// Voice Input buttons
document.getElementById('voiceAddProductBtn').addEventListener('click', (e) => {
    startVoiceInput('productName', e.currentTarget, (spoken) => {
        const match = spoken.match(/^(.+?)\s+(\d+)\s+(\d+(?:\.\d+)?)$/);
        if (match) {
            document.getElementById('productName').value = match[1].trim();
            document.getElementById('quantity').value = match[2];
            document.getElementById('price').value = match[3];
            updateLiveItemPreview();
        }
    });
});

document.getElementById('voiceSearchBtn').addEventListener('click', (e) => {
    startVoiceInput('tableSearchInput', e.currentTarget, () => {
        renderStockItems();
    });
});

// Sidebar Search functionality
searchInput.addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase().trim();
    filterReports(searchTerm);
});

function filterReports(searchTerm) {
    const reportItems = reportList.querySelectorAll('.report-item');
    reportItems.forEach(item => {
        const reportName = item.querySelector('.report-name-text').textContent.toLowerCase();
        item.style.display = (reportName.includes(searchTerm) || searchTerm === '') ? 'flex' : 'none';
    });
}

// Stock Table Search, Filter & Sort
tableSearchInput.addEventListener('input', renderStockItems);
tableSearchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && tableSearchInput.value) {
        e.stopPropagation();
        tableSearchInput.value = '';
        renderStockItems();
    }
});
filterCategory.addEventListener('change', renderStockItems);
filterStatus.addEventListener('change', renderStockItems);

document.querySelectorAll('th.sortable').forEach(th => {
    th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (sortConfig.key === key) {
            sortConfig.direction = sortConfig.direction === 'asc' ? 'desc' : 'asc';
        } else {
            sortConfig.key = key;
            sortConfig.direction = 'asc';
        }
        updateSortIndicators();
        renderStockItems();
    });
});

function updateSortIndicators() {
    document.querySelectorAll('th.sortable').forEach(th => {
        th.classList.remove('sort-asc', 'sort-desc');
        const icon = th.querySelector('.sort-icon');
        if (icon) icon.className = 'fas fa-sort sort-icon';
        if (th.dataset.sort === sortConfig.key) {
            th.classList.add(sortConfig.direction === 'asc' ? 'sort-asc' : 'sort-desc');
            if (icon) {
                icon.className = sortConfig.direction === 'asc'
                    ? 'fas fa-sort-up sort-icon'
                    : 'fas fa-sort-down sort-icon';
            }
        }
    });
}

// Edit item modal events
document.getElementById('confirmEdit').addEventListener('click', updateStockItem);
document.getElementById('closeEditModal').addEventListener('click', closeEditModal);
document.getElementById('cancelEdit').addEventListener('click', closeEditModal);
editItemModal.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && e.target.tagName === 'INPUT') {
        e.preventDefault();
        updateStockItem();
    }
});

// Quick-filter Low Stock when clicking the Low/Out Stock KPI card
const kpiLowStockCard = document.getElementById('kpiLowStockCard');
if (kpiLowStockCard) {
    kpiLowStockCard.style.cursor = 'pointer';
    kpiLowStockCard.title = 'Click to toggle Low Stock filter';
    kpiLowStockCard.addEventListener('click', () => {
        filterStatus.value = filterStatus.value === 'low' ? 'all' : 'low';
        renderStockItems();
    });
}

// Click Total Products KPI card to clear active search/category/status filters
const kpiProductsEl = document.getElementById('kpiProducts');
const kpiProductsCard = kpiProductsEl ? kpiProductsEl.closest('.kpi-card') : null;
if (kpiProductsCard) {
    kpiProductsCard.style.cursor = 'pointer';
    kpiProductsCard.title = 'Click to reset table filters';
    kpiProductsCard.addEventListener('click', () => {
        tableSearchInput.value = '';
        filterCategory.value = '';
        filterStatus.value = 'all';
        renderStockItems();
    });
}

// Save report modal events
document.getElementById('confirmSaveReport').addEventListener('click', () => {
    const reportName = document.getElementById('reportName').value.trim();
    if (!reportName) {
        showToast('Please enter a report name.', 'warning');
        return;
    }
    saveReportToStorage(reportName);
    closeSaveReportModal();
});

document.getElementById('reportName').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        document.getElementById('confirmSaveReport').click();
    }
});

// Quick "/" and "?" shortcuts when not typing in a field
document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    if (e.key === '/') {
        e.preventDefault();
        tableSearchInput.focus();
    } else if (e.key === '?') {
        e.preventDefault();
        document.getElementById('shortcutsModal').classList.add('active');
    }
});

// Reset Filters button
document.getElementById('resetFiltersBtn').addEventListener('click', () => {
    tableSearchInput.value = '';
    filterCategory.value = '';
    filterStatus.value = 'all';
    renderStockItems();
});

// Guide Modal events
document.getElementById('guideBtn').addEventListener('click', openGuideModal);
document.getElementById('openGuideFromBannerBtn').addEventListener('click', openGuideModal);
document.getElementById('closeGuideModal').addEventListener('click', () => {
    document.getElementById('guideModal').classList.remove('active');
});
document.getElementById('closeGuideFooterBtn').addEventListener('click', () => {
    document.getElementById('guideModal').classList.remove('active');
});

// WhatsApp Share buttons
document.getElementById('whatsappStockBtn').addEventListener('click', shareStockOnWhatsApp);
document.getElementById('whatsappReorderBtn').addEventListener('click', shareReorderOnWhatsApp);
document.getElementById('whatsappSaleBtn').addEventListener('click', shareSaleOnWhatsApp);

// Load Sample Demo Data buttons (empty state + Stock List toolbar)
document.getElementById('loadDemoDataBtn').addEventListener('click', loadDemoData);
document.getElementById('loadDemoToolbarBtn').addEventListener('click', loadDemoData);

// Shortcuts Modal events
document.getElementById('shortcutsBtn').addEventListener('click', () => {
    document.getElementById('shortcutsModal').classList.add('active');
});
document.getElementById('closeShortcutsModal').addEventListener('click', () => {
    document.getElementById('shortcutsModal').classList.remove('active');
});
document.getElementById('closeShortcutsFooterBtn').addEventListener('click', () => {
    document.getElementById('shortcutsModal').classList.remove('active');
});

// Rename Saved Report modal events
document.getElementById('confirmRenameReport').addEventListener('click', confirmRenameSavedReport);
document.getElementById('closeRenameReportModal').addEventListener('click', () => {
    document.getElementById('renameReportModal').classList.remove('active');
});
document.getElementById('cancelRenameReport').addEventListener('click', () => {
    document.getElementById('renameReportModal').classList.remove('active');
});
document.getElementById('renameReportInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        confirmRenameSavedReport();
    }
});

document.getElementById('closeReportModal').addEventListener('click', closeSaveReportModal);
document.getElementById('cancelSaveReport').addEventListener('click', closeSaveReportModal);

// Update active report button
updateReportBtn.addEventListener('click', () => {
    if (!isViewingReport || !currentReportId) return;
    const idx = reports.findIndex(r => r.id === currentReportId);
    if (idx === -1) return;
    reports[idx] = {
        ...reports[idx],
        date: new Date().toLocaleString(),
        shopName: shopNameInput.value || 'Stock Management',
        items: stockItems.map(item => ({ ...item })),
        language: currentLanguage,
        currency: currentCurrency,
        taxRate,
        discountRate
    };
    saveToLocalStorage();
    renderReports();
    showToast(`Report "${reports[idx].name}" updated.`, 'success');
});

// Clear current stock list (with Undo)
document.getElementById('clearStockBtn').addEventListener('click', () => {
    if (stockItems.length === 0) {
        showToast(t('noItems'), 'info');
        return;
    }
    showConfirm(t('confirmClearList'), () => {
        const snapshot = createStockSnapshot();
        const count = stockItems.length;
        stockItems = [];
        selectedItemIds.clear();
        saveToLocalStorage();
        logHistory('CLEAR', `Cleared ${count} item(s) from stock list`);
        renderStockItems();
        checkEmptyState();
        showToast(`Cleared ${count} item(s).`, 'info', () => restoreStockSnapshot(snapshot, 'Clear List'));
    });
});

// Bulk Actions listeners
selectAllRows.addEventListener('change', () => {
    const displayed = getFilteredAndSortedItems();
    if (selectAllRows.checked) {
        displayed.forEach(item => selectedItemIds.add(item.id));
    } else {
        displayed.forEach(item => selectedItemIds.delete(item.id));
    }
    renderStockItems();
});

document.getElementById('bulkClearSelectionBtn').addEventListener('click', () => {
    selectedItemIds.clear();
    renderStockItems();
});

document.getElementById('bulkDeleteBtn').addEventListener('click', () => {
    if (selectedItemIds.size === 0) return;
    const count = selectedItemIds.size;
    showConfirm(`Delete ${count} selected item(s)?`, () => {
        const snapshot = createStockSnapshot();
        stockItems = stockItems.filter(i => !selectedItemIds.has(i.id));
        selectedItemIds.clear();
        saveToLocalStorage();
        logHistory('DELETE', `Bulk deleted ${count} item(s)`);
        renderStockItems();
        showToast(`Deleted ${count} item(s).`, 'info', () => restoreStockSnapshot(snapshot, 'Bulk Delete'));
    });
});

document.getElementById('bulkMoveCategoryBtn').addEventListener('click', () => {
    const targetCat = bulkCategorySelect.value;
    if (!targetCat || selectedItemIds.size === 0) {
        showToast('Select a target category.', 'warning');
        return;
    }
    let moved = 0;
    stockItems.forEach(item => {
        if (selectedItemIds.has(item.id)) {
            item.category = targetCat;
            moved++;
        }
    });
    saveToLocalStorage();
    logHistory('EDIT', `Moved ${moved} item(s) to "${targetCat}"`);
    renderStockItems();
    showToast(`Moved ${moved} item(s) to "${targetCat}".`, 'success');
});

document.getElementById('bulkPriceAdjustBtn').addEventListener('click', () => {
    const pct = parseFloat(document.getElementById('bulkPricePercent').value);
    if (isNaN(pct) || pct === 0 || selectedItemIds.size === 0) {
        showToast('Enter a valid percentage (e.g. 10 or -10).', 'warning');
        return;
    }
    const snapshot = createStockSnapshot();
    let updated = 0;
    stockItems.forEach(item => {
        if (selectedItemIds.has(item.id)) {
            item.price = Math.max(0, Number((Number(item.price) * (1 + pct / 100)).toFixed(2)));
            updated++;
        }
    });
    document.getElementById('bulkPricePercent').value = '';
    saveToLocalStorage();
    logHistory('EDIT', `Adjusted price by ${pct > 0 ? '+' : ''}${pct}% on ${updated} item(s)`);
    renderStockItems();
    showToast(`Adjusted price on ${updated} item(s).`, 'success', () => restoreStockSnapshot(snapshot, 'Bulk Price Adjust'));
});

// Download Sample Template listener
document.getElementById('downloadTemplateBtn').addEventListener('click', downloadSampleTemplate);

// Reorder List modal listeners
document.getElementById('reorderListBtn').addEventListener('click', openReorderModal);
document.getElementById('closeReorderModal').addEventListener('click', () => {
    document.getElementById('reorderModal').classList.remove('active');
});
document.getElementById('closeReorderFooterBtn').addEventListener('click', () => {
    document.getElementById('reorderModal').classList.remove('active');
});
document.getElementById('printReorderBtn').addEventListener('click', printReorderList);
document.getElementById('copyReorderBtn').addEventListener('click', copyReorderText);
document.getElementById('exportReorderExcelBtn').addEventListener('click', exportReorderExcel);

// Quick Sale modal listeners
document.getElementById('quickSaleBtn').addEventListener('click', openQuickSaleModal);
document.getElementById('closeQuickSaleModal').addEventListener('click', () => {
    document.getElementById('quickSaleModal').classList.remove('active');
});
document.getElementById('closeQuickSaleFooterBtn').addEventListener('click', () => {
    document.getElementById('quickSaleModal').classList.remove('active');
});
document.getElementById('addToSaleCartBtn').addEventListener('click', addToSaleCart);
document.getElementById('saleQtyInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        addToSaleCart();
    }
});
document.getElementById('completeSaleBtn').addEventListener('click', completeQuickSale);

const kpiCategoriesCard = document.getElementById('kpiCategoriesCard');
if (kpiCategoriesCard) {
    kpiCategoriesCard.style.cursor = 'pointer';
    kpiCategoriesCard.title = 'Click to manage categories';
    kpiCategoriesCard.addEventListener('click', openManageCategoriesModal);
}
document.getElementById('printSaleReceiptBtn').addEventListener('click', printSaleReceipt);

// Compare Reports modal listeners
document.getElementById('compareReportsBtn').addEventListener('click', openCompareReportsModal);
document.getElementById('closeCompareModal').addEventListener('click', () => {
    document.getElementById('compareReportsModal').classList.remove('active');
});
document.getElementById('closeCompareFooterBtn').addEventListener('click', () => {
    document.getElementById('compareReportsModal').classList.remove('active');
});
document.getElementById('compareReportA').addEventListener('change', renderReportComparison);
document.getElementById('compareReportB').addEventListener('change', renderReportComparison);

// Confirm dialog modal listeners
document.getElementById('confirmModalYes').addEventListener('click', () => {
    const cb = confirmCallback;
    closeConfirmModal();
    if (typeof cb === 'function') cb();
});
document.getElementById('confirmModalNo').addEventListener('click', closeConfirmModal);
document.getElementById('closeConfirmModal').addEventListener('click', closeConfirmModal);

// Manage Categories modal events
document.getElementById('manageCategoriesBtn').addEventListener('click', openManageCategoriesModal);
document.getElementById('closeCategoriesModal').addEventListener('click', () => {
    document.getElementById('manageCategoriesModal').classList.remove('active');
});
document.getElementById('doneCategoriesModal').addEventListener('click', () => {
    document.getElementById('manageCategoriesModal').classList.remove('active');
});

// Backup & Restore modal events
document.getElementById('backupBtn').addEventListener('click', () => {
    document.getElementById('backupModal').classList.add('active');
});
document.getElementById('closeBackupModal').addEventListener('click', () => {
    document.getElementById('backupModal').classList.remove('active');
});
document.getElementById('closeBackupFooterBtn').addEventListener('click', () => {
    document.getElementById('backupModal').classList.remove('active');
});
document.getElementById('exportJsonBackupBtn').addEventListener('click', exportJsonBackup);
document.getElementById('importJsonBackupBtn').addEventListener('click', () => {
    document.getElementById('importJsonBackupInput').click();
});
document.getElementById('importJsonBackupInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) importJsonBackup(file);
    e.target.value = '';
});

// Excel/CSV Import events
document.getElementById('importExcelBtn').addEventListener('click', () => {
    document.getElementById('importExcelInput').click();
});
document.getElementById('importExcelInput').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) importFromExcel(file);
    e.target.value = '';
});

// History Modal events
document.getElementById('historyBtn').addEventListener('click', () => {
    renderHistory();
    document.getElementById('historyModal').classList.add('active');
});
document.getElementById('closeHistoryModal').addEventListener('click', () => {
    document.getElementById('historyModal').classList.remove('active');
});
document.getElementById('closeHistoryFooterBtn').addEventListener('click', () => {
    document.getElementById('historyModal').classList.remove('active');
});
document.getElementById('clearHistoryBtn').addEventListener('click', () => {
    if (stockHistory.length === 0) return;
    showConfirm('Clear all stock movement history logs?', () => {
        stockHistory = [];
        saveToLocalStorage();
        renderHistory();
        showToast('History log cleared.', 'info');
    });
});

// Barcode Scanner Modal events
document.getElementById('scanBarcodeBtn').addEventListener('click', openBarcodeModal);
document.getElementById('closeBarcodeModal').addEventListener('click', closeBarcodeModal);
document.getElementById('cancelBarcodeBtn').addEventListener('click', closeBarcodeModal);
document.getElementById('applyManualBarcodeBtn').addEventListener('click', () => {
    const code = document.getElementById('manualBarcodeInput').value.trim();
    if (code) applyScannedBarcode(code);
});
document.getElementById('manualBarcodeInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        const code = e.target.value.trim();
        if (code) applyScannedBarcode(code);
    }
});

function closeAllModals() {
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    closeEditModal();
    closeSaveReportModal();
    closeConfirmModal();
    closeBarcodeModal();
    document.getElementById('manageCategoriesModal').classList.remove('active');
    document.getElementById('backupModal').classList.remove('active');
    document.getElementById('historyModal').classList.remove('active');
    document.getElementById('reorderModal').classList.remove('active');
    document.getElementById('quickSaleModal').classList.remove('active');
    document.getElementById('compareReportsModal').classList.remove('active');
    document.getElementById('renameReportModal').classList.remove('active');
    document.getElementById('shortcutsModal').classList.remove('active');
    document.getElementById('guideModal').classList.remove('active');
}

// Click outside modal dialog on overlay backdrop to close
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeAllModals();
        }
    });
});

// Global Escape shortcut for closing modals/sidebar
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllModals();
    }
});

// Functions
function changeLanguage() {
    currentLanguage = document.getElementById("language").value;
    saveToLocalStorage();

    document.getElementById("appTitle").textContent = t('appTitle');
    document.getElementById("labelShopName").innerHTML = `<i class="fas fa-store"></i> ${t('shopName')}`;
    shopNameInput.placeholder = t('shopNamePlaceholder');
    document.getElementById("labelLanguage").innerHTML = `<i class="fas fa-language"></i> ${t('language')}`;
    document.getElementById("labelCurrency").innerHTML = `<i class="fas fa-coins"></i> ${t('currency')}`;
    document.getElementById("labelTaxRate").innerHTML = `<i class="fas fa-percent"></i> ${t('taxRate')}`;
    document.getElementById("labelDiscountRate").innerHTML = `<i class="fas fa-tags"></i> ${t('discountRate')}`;

    document.getElementById("addStockTitle").textContent = t('addNewStock');
    document.getElementById("labelCategorySection").textContent = t('categorySection');
    document.getElementById("btnManageCategories").textContent = t('manageCategories');
    document.getElementById("labelCategory").innerHTML = `<i class="fas fa-tag"></i> ${t('category')}`;
    document.getElementById("labelProduct").innerHTML = `<i class="fas fa-box"></i> ${t('productName')}`;
    document.getElementById("labelQuantity").innerHTML = `<i class="fas fa-cubes"></i> ${t('quantity')}`;
    document.getElementById("labelUnit").innerHTML = `<i class="fas fa-balance-scale"></i> ${t('unit')}`;
    document.getElementById("labelPrice").innerHTML = `<i class="fas fa-coins"></i> ${t('price')}`;
    document.getElementById("productName").placeholder = t('productName');
    document.getElementById("quantity").placeholder = t('quantity');
    document.getElementById("price").placeholder = t('price');
    document.getElementById("addStockBtn").innerHTML = `<i class="fas fa-plus"></i> ${t('addStock')}`;
    document.getElementById("btnMoreDetails").textContent = t('moreDetails');
    document.getElementById("btnScanBarcode").textContent = t('scanBarcode');
    document.getElementById("backButtonText").textContent = t('backToNewEntry');
    document.getElementById("quickAddCategoryBtn").innerHTML = `<i class="fas fa-plus"></i> ${t('quickAdd')}`;
    document.getElementById("quickAddCategory").placeholder = t('newCategory');
    document.getElementById("searchInput").placeholder = t('searchReports');
    document.getElementById("savedReportsTitle").textContent = t('savedReports');
    document.getElementById("tableSearchInput").placeholder = t('searchProducts');
    document.getElementById("btnClearList").textContent = t('clearList');

    // KPI & Analytics labels
    document.getElementById("kpiProductsLabel").textContent = t('kpiProducts');
    document.getElementById("kpiUnitsLabel").textContent = t('kpiUnits');
    document.getElementById("kpiValueLabel").textContent = t('kpiValue');
    document.getElementById("kpiLowStockLabel").textContent = t('kpiLowStock');
    document.getElementById("kpiCategoriesLabel").textContent = t('kpiCategories');
    document.getElementById("analyticsTitle").textContent = t('analyticsTitle');

    // Filter dropdowns
    const firstOption = categorySelect.options[0];
    if (firstOption) firstOption.textContent = t('selectCategory');
    const firstFilterCat = filterCategory.options[0];
    if (firstFilterCat) firstFilterCat.textContent = t('allCategories');
    filterStatus.options[0].textContent = t('allStatus');
    filterStatus.options[1].textContent = t('inStock');
    filterStatus.options[2].textContent = t('lowStock');
    filterStatus.options[3].textContent = t('outOfStock');
    if (filterStatus.options[4]) filterStatus.options[4].textContent = t('expiringSoon');
    if (filterStatus.options[5]) filterStatus.options[5].textContent = t('expired');

    // Update table headers while keeping sort icons
    document.getElementById("stockListTitle").textContent = t('stockList');
    document.getElementById("thCategory").innerHTML = `${t('category')} <i class="fas fa-sort sort-icon"></i>`;
    document.getElementById("thProduct").innerHTML = `${t('productName')} <i class="fas fa-sort sort-icon"></i>`;
    document.getElementById("thQuantity").innerHTML = `${t('quantity')} <i class="fas fa-sort sort-icon"></i>`;
    document.getElementById("thPrice").innerHTML = `${t('price')} <i class="fas fa-sort sort-icon"></i>`;
    document.getElementById("thTotal").innerHTML = `${t('total')} <i class="fas fa-sort sort-icon"></i>`;
    document.getElementById("thActions").textContent = t('actions');
    updateSortIndicators();

    // Update buttons
    document.getElementById("btnExcel").textContent = t('exportToExcel');
    document.getElementById("btnImportExcel").textContent = t('importExcel');
    document.getElementById("btnPrint").textContent = t('printReport');
    document.getElementById("btnPDF").textContent = t('exportToPDF');
    document.getElementById("btnSave").textContent = t('saveReport');
    document.getElementById("btnUpdateReport").textContent = t('updateReport');
    document.getElementById("btnExportPDF").textContent = t('generatePDF');
    document.getElementById("btnUnicodePdf").textContent = t('unicodePdf');

    renderPresetCategories();
    updateHeaderAndGuideLabels();
    renderStockItems();
    renderReports();
}

function addCategory(name) {
    const trimmed = name.trim();
    if (!trimmed) return false;
    if (!categories.includes(trimmed)) {
        categories.push(trimmed);
        saveToLocalStorage();
        updateCategorySelect();
        updateDashboardSummary();
        return true;
    }
    return false;
}

function updateCategorySelect() {
    const prevSelected = categorySelect.value;
    const prevFilter = filterCategory.value;

    categorySelect.innerHTML = `<option value="">${t('selectCategory')}</option>`;
    editCategory.innerHTML = '';
    filterCategory.innerHTML = `<option value="">${t('allCategories')}</option>`;
    if (bulkCategorySelect) {
        bulkCategorySelect.innerHTML = `<option value="">Move to category...</option>`;
    }

    categories.forEach(category => {
        const opt1 = document.createElement('option');
        opt1.value = category;
        opt1.textContent = category;
        categorySelect.appendChild(opt1);

        const opt2 = document.createElement('option');
        opt2.value = category;
        opt2.textContent = category;
        editCategory.appendChild(opt2);

        const opt3 = document.createElement('option');
        opt3.value = category;
        opt3.textContent = category;
        filterCategory.appendChild(opt3);

        if (bulkCategorySelect) {
            const opt4 = document.createElement('option');
            opt4.value = category;
            opt4.textContent = category;
            bulkCategorySelect.appendChild(opt4);
        }
    });

    if (categories.includes(prevSelected)) categorySelect.value = prevSelected;
    if (categories.includes(prevFilter)) filterCategory.value = prevFilter;
}

function openManageCategoriesModal() {
    renderCategoryManageList();
    document.getElementById('manageCategoriesModal').classList.add('active');
}

function renderCategoryManageList() {
    const list = document.getElementById('categoryManageList');
    list.innerHTML = '';

    if (categories.length === 0) {
        list.innerHTML = `<p class="muted-text" style="text-align:center; padding: 20px;">No categories yet. Add one above the form.</p>`;
        return;
    }

    categories.forEach((cat, idx) => {
        const usageCount = stockItems.filter(i => i.category === cat).length;
        const row = document.createElement('div');
        row.className = 'category-manage-row';
        row.innerHTML = `
            <input type="text" class="input-control" value="${escapeHtml(cat)}" id="catRenameInput_${idx}">
            <span class="unit-badge" title="Items using this category">${usageCount} items</span>
            <button type="button" class="btn btn-sm btn-primary" onclick="renameCategory(${idx})" title="Save rename">
                <i class="fas fa-check"></i>
            </button>
            <button type="button" class="btn btn-sm btn-danger" onclick="deleteCategory(${idx})" title="Delete category">
                <i class="fas fa-trash"></i>
            </button>
        `;
        list.appendChild(row);
    });
}

function renameCategory(idx) {
    const oldName = categories[idx];
    const input = document.getElementById(`catRenameInput_${idx}`);
    const newName = input ? input.value.trim() : '';

    if (!newName) {
        showToast('Category name cannot be empty.', 'warning');
        return;
    }
    if (newName === oldName) return;
    if (categories.includes(newName)) {
        showToast('Category already exists.', 'warning');
        return;
    }

    categories[idx] = newName;
    stockItems.forEach(item => {
        if (item.category === oldName) item.category = newName;
    });
    saveToLocalStorage();
    updateCategorySelect();
    renderCategoryManageList();
    renderStockItems();
    logHistory('EDIT', `Renamed category "${oldName}" to "${newName}"`);
    showToast(`Category renamed to "${newName}".`, 'success');
}

function deleteCategory(idx) {
    const catName = categories[idx];
    const usageCount = stockItems.filter(i => i.category === catName).length;
    const msg = usageCount > 0
        ? `Category "${catName}" is used by ${usageCount} item(s). Remove it from the category list?`
        : `Delete category "${catName}"?`;

    showConfirm(msg, () => {
        categories.splice(idx, 1);
        saveToLocalStorage();
        updateCategorySelect();
        renderCategoryManageList();
        updateDashboardSummary();
        logHistory('DELETE', `Deleted category "${catName}"`);
        showToast(`Category "${catName}" deleted.`, 'info');
    });
}

function findMatchingStockItem(category, productName, sku) {
    const skuNorm = (sku || '').trim().toLowerCase();
    if (skuNorm) {
        const bySku = stockItems.find(i => (i.sku || '').trim().toLowerCase() === skuNorm);
        if (bySku) return bySku;
    }
    const catNorm = (category || '').trim().toLowerCase();
    const nameNorm = (productName || '').trim().toLowerCase();
    return stockItems.find(i =>
        (i.category || '').trim().toLowerCase() === catNorm &&
        (i.productName || '').trim().toLowerCase() === nameNorm
    ) || null;
}

function addStockItem(category, productName, quantity, price, extra = {}) {
    if (category && !categories.includes(category)) {
        addCategory(category);
    }

    const mergeToggle = document.getElementById('mergeDuplicatesCheck');
    const shouldMerge = extra.merge !== undefined ? extra.merge : (mergeToggle && mergeToggle.checked);
    if (shouldMerge) {
        const existing = findMatchingStockItem(category, productName, extra.sku);
        if (existing) {
            const oldQty = Number(existing.quantity) || 0;
            const addQty = Number(quantity) || 0;
            existing.quantity = oldQty + addQty;
            if (!isNaN(Number(price)) && Number(price) >= 0) existing.price = Number(price);
            if (extra.costPrice !== undefined && extra.costPrice !== null && extra.costPrice !== '') existing.costPrice = Number(extra.costPrice);
            if (extra.location) existing.location = extra.location;
            if (extra.supplier) existing.supplier = extra.supplier;
            if (extra.expiryDate) existing.expiryDate = extra.expiryDate;
            if (extra.notes) existing.notes = extra.notes;
            saveToLocalStorage();
            logHistory('STOCK_IN', `Merged +${addQty} ${existing.unit || 'pcs'} into "${existing.productName}" (${oldQty} → ${existing.quantity})`);
            renderStockItems();
            checkEmptyState();
            return 'merged';
        }
    }

    const newItem = {
        id: Date.now().toString() + Math.random().toString(36).slice(2, 5),
        category,
        productName,
        quantity: Number(quantity),
        price: Number(price),
        costPrice: (extra.costPrice !== undefined && extra.costPrice !== null && extra.costPrice !== '') ? Number(extra.costPrice) : null,
        unit: extra.unit || 'pcs',
        location: extra.location || '',
        sku: extra.sku || '',
        minStock: (extra.minStock !== undefined && extra.minStock !== null && extra.minStock !== '') ? Number(extra.minStock) : null,
        supplier: extra.supplier || '',
        expiryDate: extra.expiryDate || '',
        notes: extra.notes || ''
    };

    stockItems.push(newItem);
    saveToLocalStorage();
    logHistory('ADD', `Added ${newItem.quantity} ${newItem.unit} of "${newItem.productName}" (${newItem.category})`);
    renderStockItems();
    checkEmptyState();
    return 'added';
}

function duplicateStockItem(id) {
    const item = stockItems.find(i => i.id === id);
    if (!item) return;
    const copy = {
        ...item,
        id: Date.now().toString() + Math.random().toString(36).slice(2, 5),
        productName: `${item.productName} (Copy)`
    };
    const idx = stockItems.findIndex(i => i.id === id);
    stockItems.splice(idx + 1, 0, copy);
    saveToLocalStorage();
    logHistory('ADD', `Duplicated "${item.productName}"`);
    renderStockItems();
    showToast(`Duplicated "${item.productName}".`, 'success');
}

function adjustQuantity(id, delta) {
    const item = stockItems.find(i => i.id === id);
    if (!item) return;
    const oldQty = Number(item.quantity) || 0;
    const newQty = Math.max(0, oldQty + delta);
    if (newQty === oldQty) return;

    item.quantity = newQty;
    saveToLocalStorage();
    logHistory(delta > 0 ? 'STOCK_IN' : 'STOCK_OUT', `${item.productName}: ${oldQty} → ${newQty} ${item.unit || 'pcs'}`);
    renderStockItems();
}

function getFilteredAndSortedItems() {
    const search = (tableSearchInput.value || '').toLowerCase().trim();
    const catFilter = filterCategory.value;
    const statusFilter = filterStatus.value;

    let result = stockItems.filter(item => {
        if (catFilter && item.category !== catFilter) return false;
        if (statusFilter === 'out' && !isOutOfStock(item)) return false;
        if (statusFilter === 'low' && !isLowStock(item)) return false;
        if (statusFilter === 'in' && (isOutOfStock(item) || isLowStock(item))) return false;
        if (statusFilter === 'expiring' && !isExpiringSoon(item)) return false;
        if (statusFilter === 'expired' && !isExpired(item)) return false;

        if (search) {
            const haystack = [
                item.category,
                item.productName,
                item.sku,
                item.location,
                item.supplier,
                item.notes
            ].filter(Boolean).join(' ').toLowerCase();
            if (!haystack.includes(search)) return false;
        }
        return true;
    });

    if (sortConfig.key) {
        const dir = sortConfig.direction === 'asc' ? 1 : -1;
        result = [...result].sort((a, b) => {
            let valA, valB;
            if (sortConfig.key === 'total') {
                valA = Number(a.quantity) * Number(a.price);
                valB = Number(b.quantity) * Number(b.price);
            } else if (sortConfig.key === 'quantity' || sortConfig.key === 'price') {
                valA = Number(a[sortConfig.key]);
                valB = Number(b[sortConfig.key]);
            } else {
                valA = String(a[sortConfig.key] || '').toLowerCase();
                valB = String(b[sortConfig.key] || '').toLowerCase();
            }
            if (valA < valB) return -1 * dir;
            if (valA > valB) return 1 * dir;
            return 0;
        });
    }

    return result;
}

function calculateFinancials(items) {
    const totalUnits = items.reduce((sum, i) => sum + (Number(i.quantity) || 0), 0);
    const subtotal = items.reduce((sum, i) => sum + ((Number(i.quantity) || 0) * (Number(i.price) || 0)), 0);
    const discountAmt = subtotal * ((Number(discountRate) || 0) / 100);
    const afterDiscount = Math.max(0, subtotal - discountAmt);
    const taxAmt = afterDiscount * ((Number(taxRate) || 0) / 100);
    const grandTotal = afterDiscount + taxAmt;
    return { totalUnits, subtotal, discountAmt, taxAmt, grandTotal };
}

function updateDashboardSummary() {
    const { totalUnits, grandTotal } = calculateFinancials(stockItems);
    const lowOrOutCount = stockItems.filter(i => isLowStock(i) || isOutOfStock(i)).length;

    document.getElementById('kpiProducts').textContent = stockItems.length;
    document.getElementById('kpiUnits').textContent = totalUnits;
    document.getElementById('kpiValue').textContent = formatMoney(grandTotal);
    document.getElementById('kpiLowStock').textContent = lowOrOutCount;
    document.getElementById('kpiCategories').textContent = categories.length;

    const profitCard = document.getElementById('kpiProfitCard');
    const itemsWithCost = stockItems.filter(i => i.costPrice !== null && i.costPrice !== undefined && i.costPrice !== '');
    if (profitCard) {
        if (itemsWithCost.length > 0) {
            const estProfit = itemsWithCost.reduce((sum, i) => {
                const qty = Number(i.quantity) || 0;
                return sum + qty * ((Number(i.price) || 0) - (Number(i.costPrice) || 0));
            }, 0);
            document.getElementById('kpiProfit').textContent = formatMoney(estProfit);
            profitCard.style.display = 'flex';
        } else {
            profitCard.style.display = 'none';
        }
    }

    const lowCard = document.getElementById('kpiLowStockCard');
    lowCard.classList.toggle('kpi-alert', lowOrOutCount > 0);
    lowCard.classList.toggle('kpi-warning', lowOrOutCount === 0);

    renderCategoryAnalytics();
}

function renderCategoryAnalytics() {
    const container = document.getElementById('categoryBreakdownList');
    if (stockItems.length === 0) {
        container.innerHTML = `<p class="muted-text">${escapeHtml(t('noItems'))}</p>`;
        return;
    }

    const totalVal = stockItems.reduce((sum, i) => sum + (Number(i.quantity) * Number(i.price)), 0);
    const map = {};
    stockItems.forEach(item => {
        const cat = item.category || 'Uncategorized';
        if (!map[cat]) map[cat] = { count: 0, qty: 0, value: 0 };
        map[cat].count += 1;
        map[cat].qty += Number(item.quantity) || 0;
        map[cat].value += (Number(item.quantity) || 0) * (Number(item.price) || 0);
    });

    const entries = Object.entries(map).sort((a, b) => b[1].value - a[1].value);
    container.innerHTML = entries.map(([cat, stat]) => {
        const pct = totalVal > 0 ? Math.round((stat.value / totalVal) * 100) : 0;
        const isActive = filterCategory.value === cat;
        return `
            <div class="breakdown-item" data-category="${escapeHtml(cat)}" style="cursor: pointer; ${isActive ? 'border-color: var(--primary); box-shadow: 0 0 0 2px var(--primary-soft);' : ''}" title="Click to filter table by ${escapeHtml(cat)}">
                <div class="breakdown-top">
                    <span>${escapeHtml(cat)}</span>
                    <span>${formatMoney(stat.value)}</span>
                </div>
                <div class="breakdown-meta">
                    <span>${stat.count} item(s) · ${stat.qty} qty</span>
                    <span>${pct}%</span>
                </div>
                <div class="breakdown-bar-bg">
                    <div class="breakdown-bar-fill" style="width: ${pct}%;"></div>
                </div>
            </div>
        `;
    }).join('');

    container.querySelectorAll('.breakdown-item[data-category]').forEach(card => {
        card.addEventListener('click', () => {
            const selectedCat = card.dataset.category;
            filterCategory.value = filterCategory.value === selectedCat ? '' : selectedCat;
            renderStockItems();
        });
    });
}

function updateBulkSelectionUI(displayedItems) {
    // Prune stale IDs that no longer exist
    const validIds = new Set(stockItems.map(i => i.id));
    selectedItemIds.forEach(id => {
        if (!validIds.has(id)) selectedItemIds.delete(id);
    });

    if (bulkActionsBar) {
        if (selectedItemIds.size > 0) {
            bulkSelectedCount.textContent = selectedItemIds.size;
            bulkActionsBar.style.display = 'flex';
        } else {
            bulkActionsBar.style.display = 'none';
        }
    }

    if (selectAllRows) {
        const visibleIds = displayedItems.map(i => i.id);
        const allChecked = visibleIds.length > 0 && visibleIds.every(id => selectedItemIds.has(id));
        selectAllRows.checked = allChecked;
        selectAllRows.indeterminate = !allChecked && visibleIds.some(id => selectedItemIds.has(id));
    }
}

function toggleRowSelection(id, checked) {
    if (checked) selectedItemIds.add(id);
    else selectedItemIds.delete(id);
    updateBulkSelectionUI(getFilteredAndSortedItems());
}

function renderStockItems() {
    stockTable.innerHTML = '';
    const displayedItems = getFilteredAndSortedItems();

    displayedItems.forEach((item, index) => {
        const qty = Number(item.quantity) || 0;
        const price = Number(item.price) || 0;
        const total = qty * price;
        const unit = item.unit || 'pcs';
        const out = isOutOfStock(item);
        const low = isLowStock(item);
        const expired = isExpired(item);
        const expiringSoon = isExpiringSoon(item);

        const row = document.createElement('tr');
        row.className = 'fade-in';
        if (out) row.classList.add('out-stock-row');
        else if (low) row.classList.add('low-stock-row');

        let statusBadge = '';
        if (out) {
            statusBadge = `<span class="status-badge out clickable-pill" onclick="applyStatusQuickFilter('out')" title="Filter Out of Stock"><i class="fas fa-circle-xmark"></i> ${escapeHtml(t('outOfStock'))}</span>`;
        } else if (low) {
            statusBadge = `<span class="status-badge low clickable-pill" onclick="applyStatusQuickFilter('low')" title="Filter Low Stock"><i class="fas fa-triangle-exclamation"></i> ${escapeHtml(t('lowStock'))}</span>`;
        }
        if (expired) {
            statusBadge += `<span class="status-badge expired clickable-pill" onclick="applyStatusQuickFilter('expired')" title="Filter Expired"><i class="fas fa-calendar-xmark"></i> ${escapeHtml(t('expired'))}</span>`;
        } else if (expiringSoon) {
            statusBadge += `<span class="status-badge low clickable-pill" onclick="applyStatusQuickFilter('expiring')" title="Filter Expiring Soon"><i class="fas fa-hourglass-half"></i> ${escapeHtml(t('expiringSoon'))}</span>`;
        }

        if (item.costPrice !== null && item.costPrice !== undefined && item.costPrice !== '') {
            const cost = Number(item.costPrice) || 0;
            const unitProfit = price - cost;
            const marginPct = price > 0 ? Math.round((unitProfit / price) * 100) : 0;
            statusBadge += `<span class="status-badge profit" title="Cost: ${formatMoney(cost)}"><i class="fas fa-chart-line"></i> ${unitProfit >= 0 ? '+' : ''}${formatMoney(unitProfit)} (${marginPct}%)</span>`;
        }

        const metaPills = [];
        if (item.sku) metaPills.push(`<span class="meta-pill clickable-pill" data-filter="${escapeHtml(item.sku)}" onclick="applyTableQuickFilter(this.dataset.filter)" title="Filter by SKU"><i class="fas fa-barcode"></i> ${escapeHtml(item.sku)}</span>`);
        if (item.location) metaPills.push(`<span class="meta-pill clickable-pill" data-filter="${escapeHtml(item.location)}" onclick="applyTableQuickFilter(this.dataset.filter)" title="Filter by Location"><i class="fas fa-map-marker-alt"></i> ${escapeHtml(item.location)}</span>`);
        if (item.supplier) metaPills.push(`<span class="meta-pill clickable-pill" data-filter="${escapeHtml(item.supplier)}" onclick="applyTableQuickFilter(this.dataset.filter)" title="Filter by Supplier"><i class="fas fa-truck"></i> ${escapeHtml(item.supplier)}</span>`);
        if (item.expiryDate) metaPills.push(`<span class="meta-pill"><i class="fas fa-calendar"></i> ${escapeHtml(item.expiryDate)}</span>`);
        if (item.notes) metaPills.push(`<span class="meta-pill"><i class="fas fa-sticky-note"></i> ${escapeHtml(item.notes)}</span>`);

        const isChecked = selectedItemIds.has(item.id) ? 'checked' : '';

        row.addEventListener('dblclick', (e) => {
            if (e.target.closest('button, input, label, .clickable-pill')) return;
            openEditModal(item.id);
        });

        row.innerHTML = `
            <td><label class="row-cb-label"><input type="checkbox" class="row-select-cb" ${isChecked} onchange="toggleRowSelection('${item.id}', this.checked)"> <span>${index + 1}</span></label></td>
            <td>${escapeHtml(item.category)}</td>
            <td>
                <div><strong>${escapeHtml(item.productName)}</strong>${statusBadge}</div>
                ${metaPills.length ? `<div class="item-submeta">${metaPills.join('')}</div>` : ''}
            </td>
            <td>
                <div class="qty-stepper">
                    <button type="button" class="qty-step-btn" onclick="adjustQuantity('${item.id}', -1)" title="Decrease quantity">-</button>
                    <span><strong>${qty}</strong></span>
                    <button type="button" class="qty-step-btn" onclick="adjustQuantity('${item.id}', 1)" title="Increase quantity">+</button>
                    <span class="unit-badge">${escapeHtml(unit)}</span>
                </div>
            </td>
            <td>${formatMoney(price)}</td>
            <td>${formatMoney(total)}</td>
            <td class="action-cell">
                <button type="button" class="action-btn action-btn-edit tooltip" onclick="openEditModal('${item.id}')">
                    <i class="fas fa-edit"></i>
                    <span class="tooltiptext">${escapeHtml(t('edit'))}</span>
                </button>
                <button type="button" class="action-btn action-btn-duplicate tooltip" onclick="duplicateStockItem('${item.id}')">
                    <i class="fas fa-copy"></i>
                    <span class="tooltiptext">${escapeHtml(t('duplicate'))}</span>
                </button>
                <button type="button" class="action-btn action-btn-delete tooltip" onclick="deleteStockItem('${item.id}')">
                    <i class="fas fa-trash-alt"></i>
                    <span class="tooltiptext">${escapeHtml(t('delete'))}</span>
                </button>
            </td>
        `;
        stockTable.appendChild(row);
    });

    updateBulkSelectionUI(displayedItems);

    // Render summary footer
    if (displayedItems.length > 0) {
        const fin = calculateFinancials(displayedItems);
        let footHtml = `
            <tr>
                <td colspan="3" style="text-align:right;">${escapeHtml(t('subtotal'))}:</td>
                <td>${fin.totalUnits}</td>
                <td>—</td>
                <td>${formatMoney(fin.subtotal)}</td>
                <td></td>
            </tr>
        `;
        if (discountRate > 0) {
            footHtml += `
                <tr>
                    <td colspan="5" style="text-align:right;">${escapeHtml(t('discount'))} (${discountRate}%):</td>
                    <td>-${formatMoney(fin.discountAmt)}</td>
                    <td></td>
                </tr>
            `;
        }
        if (taxRate > 0) {
            footHtml += `
                <tr>
                    <td colspan="5" style="text-align:right;">${escapeHtml(t('tax'))} (${taxRate}%):</td>
                    <td>+${formatMoney(fin.taxAmt)}</td>
                    <td></td>
                </tr>
            `;
        }
        footHtml += `
            <tr class="grand-total-row">
                <td colspan="5" style="text-align:right;">${escapeHtml(t('grandTotal'))}:</td>
                <td>${formatMoney(fin.grandTotal)}</td>
                <td></td>
            </tr>
        `;
        stockTableFoot.innerHTML = footHtml;
        stockTableFoot.style.display = 'table-footer-group';
    } else {
        stockTableFoot.innerHTML = '';
        stockTableFoot.style.display = 'none';
    }

    checkEmptyState(displayedItems.length);
    updateDashboardSummary();
}

function deleteStockItem(id) {
    const item = stockItems.find(i => i.id === id);
    if (!item) return;

    showConfirm(t('confirmDelete'), () => {
        const snapshot = createStockSnapshot();
        stockItems = stockItems.filter(i => i.id !== id);
        selectedItemIds.delete(id);
        saveToLocalStorage();
        logHistory('DELETE', `Deleted "${item.productName}" (${item.quantity} ${item.unit || 'pcs'})`);
        renderStockItems();
        checkEmptyState();
        showToast(`Deleted "${item.productName}".`, 'info', () => restoreStockSnapshot(snapshot, `Delete ${item.productName}`));
    });
}

function openEditModal(id) {
    const item = stockItems.find(item => item.id === id);
    if (!item) return;

    editingItemId = id;
    if (item.category && !categories.includes(item.category)) {
        addCategory(item.category);
    }
    document.getElementById('editCategory').value = item.category;
    document.getElementById('editProductName').value = item.productName;
    document.getElementById('editQuantity').value = item.quantity;
    document.getElementById('editUnit').value = item.unit || 'pcs';
    document.getElementById('editPrice').value = item.price;
    document.getElementById('editCostPrice').value = (item.costPrice !== null && item.costPrice !== undefined) ? item.costPrice : '';
    document.getElementById('editLocation').value = item.location || '';
    document.getElementById('editMinStock').value = (item.minStock !== null && item.minStock !== undefined) ? item.minStock : '';
    document.getElementById('editSku').value = item.sku || '';
    document.getElementById('editSupplier').value = item.supplier || '';
    document.getElementById('editExpiry').value = item.expiryDate || '';
    document.getElementById('editNotes').value = item.notes || '';
    document.getElementById('editItemId').value = id;

    editItemModal.classList.add('active');
}

function closeEditModal() {
    editItemModal.classList.remove('active');
    editingItemId = null;
}

function updateStockItem() {
    const id = document.getElementById('editItemId').value;
    const category = document.getElementById('editCategory').value;
    const productName = document.getElementById('editProductName').value.trim();
    const quantity = parseInt(document.getElementById('editQuantity').value, 10);
    const unit = document.getElementById('editUnit').value || 'pcs';
    const price = parseFloat(document.getElementById('editPrice').value);
    const costPriceRaw = document.getElementById('editCostPrice').value;
    const costPrice = costPriceRaw !== '' ? Math.max(0, parseFloat(costPriceRaw)) : null;
    const location = document.getElementById('editLocation').value.trim();
    const minStockRaw = document.getElementById('editMinStock').value;
    const minStock = minStockRaw !== '' ? Math.max(0, parseInt(minStockRaw, 10)) : null;
    const sku = document.getElementById('editSku').value.trim();
    const supplier = document.getElementById('editSupplier').value.trim();
    const expiryDate = document.getElementById('editExpiry').value;
    const notes = document.getElementById('editNotes').value.trim();

    if (!category || !productName || isNaN(quantity) || quantity < 0 || isNaN(price) || price < 0) {
        showToast('Please enter valid item details.', 'error');
        return;
    }

    const index = stockItems.findIndex(item => item.id === id);
    if (index !== -1) {
        stockItems[index] = {
            id,
            category,
            productName,
            quantity,
            unit,
            price,
            costPrice,
            location,
            minStock,
            sku,
            supplier,
            expiryDate,
            notes
        };

        saveToLocalStorage();
        logHistory('EDIT', `Updated "${productName}" (${quantity} ${unit} @ ${formatMoney(price)})`);
        renderStockItems();
        closeEditModal();
        showToast(`Updated "${productName}".`, 'success');
    }
}

function applyTableQuickFilter(text) {
    tableSearchInput.value = tableSearchInput.value === text ? '' : text;
    renderStockItems();
}

function applyStatusQuickFilter(status) {
    filterStatus.value = filterStatus.value === status ? 'all' : status;
    renderStockItems();
}

function checkEmptyState(displayedCount = null) {
    const count = displayedCount !== null ? displayedCount : getFilteredAndSortedItems().length;
    const emptyP = document.querySelector("#emptyState p");
    const demoWrap = document.getElementById('emptyDemoWrap');
    const resetBtn = document.getElementById('resetFiltersBtn');

    if (resetBtn) {
        const hasFilters = Boolean(tableSearchInput.value.trim() || filterCategory.value || filterStatus.value !== 'all');
        resetBtn.style.display = hasFilters ? 'inline-flex' : 'none';
    }

    if (stockItems.length === 0) {
        emptyP.textContent = t('noItems');
        emptyState.style.display = "block";
        if (demoWrap) demoWrap.style.display = 'block';
    } else if (count === 0) {
        emptyP.textContent = t('noMatches');
        emptyState.style.display = "block";
        if (demoWrap) demoWrap.style.display = 'none';
    } else {
        emptyState.style.display = "none";
    }
}

function saveReport() {
    if (stockItems.length === 0) {
        showToast(t('noItems'), 'warning');
        return;
    }
    document.getElementById('reportName').value = '';
    saveReportModal.classList.add('active');
    setTimeout(() => document.getElementById('reportName').focus(), 100);
}

function closeSaveReportModal() {
    saveReportModal.classList.remove('active');
}

function saveReportToStorage(name) {
    const shopName = shopNameInput.value || 'Stock Management';
    const report = {
        id: Date.now().toString(),
        name,
        date: new Date().toLocaleString(),
        shopName,
        items: stockItems.map(item => ({ ...item })),
        language: currentLanguage,
        currency: currentCurrency,
        taxRate,
        discountRate
    };

    reports.push(report);
    isViewingReport = false;
    currentReportId = null;

    // Clear the stock items from the main dashboard after saving
    stockItems = [];
    saveToLocalStorage();
    renderReports();
    renderStockItems();
    updateViewingUI();
    showToast(`Report "${name}" saved.`, 'success');
}

function renderReports() {
    reportList.innerHTML = '';
    if (reports.length === 0) {
        reportList.innerHTML = `<li class="muted-text" style="padding: 10px 4px;">No saved reports yet.</li>`;
        return;
    }

    reports.forEach(report => {
        const li = document.createElement('li');
        li.className = 'report-item';
        const itemCount = Array.isArray(report.items) ? report.items.length : 0;
        li.innerHTML = `
            <div class="report-item-header">
                <span class="report-name-text"><span class="report-status ${currentReportId === report.id ? 'active' : ''}"></span>${escapeHtml(report.name)}</span>
                <div class="report-actions">
                    <button type="button" class="tooltip" onclick="loadReport('${report.id}')" title="${escapeHtml(t('view'))}">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button type="button" class="tooltip" onclick="openRenameReportModal('${report.id}')" title="Rename">
                        <i class="fas fa-pen"></i>
                    </button>
                    <button type="button" class="tooltip" onclick="duplicateReport('${report.id}')" title="${escapeHtml(t('duplicate'))}">
                        <i class="fas fa-copy"></i>
                    </button>
                    <button type="button" class="tooltip" onclick="deleteReport('${report.id}')" title="${escapeHtml(t('delete'))}">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </div>
            <span class="report-item-date">${escapeHtml(report.date)} · ${itemCount} item(s)</span>
        `;
        li.addEventListener('click', (e) => {
            if (e.target.closest('.report-actions')) return;
            loadReport(report.id);
        });
        reportList.appendChild(li);
    });
}

function updateViewingUI() {
    if (isViewingReport && currentReportId) {
        const rep = reports.find(r => r.id === currentReportId);
        backButton.classList.add('visible');
        updateReportBtn.style.display = 'inline-flex';
        if (rep) {
            viewingReportName.textContent = rep.name;
            viewingBadge.style.display = 'inline-flex';
        }
    } else {
        backButton.classList.remove('visible');
        updateReportBtn.style.display = 'none';
        viewingBadge.style.display = 'none';
    }
}

function loadReport(id) {
    const report = reports.find(r => r.id === id);
    if (!report) return;

    shopNameInput.value = report.shopName || '';
    stockItems = (report.items || []).map(item => ({ ...item }));

    // Ensure categories from report exist
    stockItems.forEach(item => {
        if (item.category && !categories.includes(item.category)) {
            categories.push(item.category);
        }
    });
    updateCategorySelect();

    if (report.currency) {
        currentCurrency = report.currency;
        currencySelect.value = currentCurrency;
    }
    if (report.taxRate !== undefined) {
        taxRate = Number(report.taxRate) || 0;
        taxRateInput.value = taxRate;
    }
    if (report.discountRate !== undefined) {
        discountRate = Number(report.discountRate) || 0;
        discountRateInput.value = discountRate;
    }

    isViewingReport = true;
    currentReportId = id;

    if (report.language) {
        document.getElementById('language').value = report.language;
        currentLanguage = report.language;
        changeLanguage();
    } else {
        renderStockItems();
        renderReports();
    }

    updateViewingUI();
    sidebar.classList.remove('active');
    sidebarOverlay.classList.remove('active');
    saveToLocalStorage();
    showToast(`Loaded report "${report.name}".`, 'info');
}

function duplicateReport(id) {
    const report = reports.find(r => r.id === id);
    if (!report) return;

    const copy = {
        ...report,
        id: Date.now().toString(),
        name: `${report.name} (Copy)`,
        date: new Date().toLocaleString(),
        items: (report.items || []).map(item => ({ ...item }))
    };
    reports.push(copy);
    saveToLocalStorage();
    renderReports();
    showToast(`Duplicated "${report.name}".`, 'success');
}

function resetToNewEntry() {
    stockItems = [];
    isViewingReport = false;
    currentReportId = null;
    updateViewingUI();
    renderReports();
    saveToLocalStorage();
    renderStockItems();
}

function deleteReport(id) {
    const rep = reports.find(r => r.id === id);
    showConfirm(t('confirmDeleteReport'), () => {
        reports = reports.filter(r => r.id !== id);
        if (currentReportId === id) {
            resetToNewEntry();
        }
        saveToLocalStorage();
        renderReports();
        if (rep) showToast(`Deleted report "${rep.name}".`, 'info');
    });
}

function getExportItems() {
    if (exportFilteredOnly && exportFilteredOnly.checked) {
        return getFilteredAndSortedItems();
    }
    return stockItems;
}

function printReport() {
    const itemsToPrint = getExportItems();
    if (itemsToPrint.length === 0) {
        showToast(t('noItems'), 'warning');
        return;
    }

    const shopName = shopNameInput.value || "Stock Management";
    document.getElementById("printShopName").textContent = shopName;

    const now = new Date();
    const formattedDate = now.toLocaleDateString() + ' ' + now.toLocaleTimeString();
    document.getElementById("printDate").textContent = "Generated on: " + formattedDate;
    document.getElementById("printFooterDate").textContent = formattedDate;

    // If "Export filtered only" is unchecked while filters are active, temporarily show all items for print
    const needsUnfilteredPrint = !(exportFilteredOnly && exportFilteredOnly.checked) &&
        Boolean(tableSearchInput.value.trim() || filterCategory.value || filterStatus.value !== 'all');

    let savedFilterState = null;
    if (needsUnfilteredPrint) {
        savedFilterState = {
            search: tableSearchInput.value,
            cat: filterCategory.value,
            status: filterStatus.value
        };
        tableSearchInput.value = '';
        filterCategory.value = '';
        filterStatus.value = 'all';
        renderStockItems();
    }

    window.print();

    if (savedFilterState) {
        tableSearchInput.value = savedFilterState.search;
        filterCategory.value = savedFilterState.cat;
        filterStatus.value = savedFilterState.status;
        renderStockItems();
    }
}

function exportToExcel() {
    const itemsToExport = getExportItems();
    if (itemsToExport.length === 0) {
        showToast(t('noItems'), 'warning');
        return;
    }
    if (typeof XLSX === 'undefined') {
        showToast('Excel library not loaded (check internet connection).', 'error');
        return;
    }

    const shopName = shopNameInput.value || "Stock Management";
    const now = new Date();
    const formattedDate = now.toLocaleDateString().replace(/\//g, '-');

    const data = [
        [
            '#',
            t('category'),
            t('productName'),
            t('quantity'),
            t('unit'),
            `${t('price')} (${currentCurrency})`,
            'Cost Price',
            `${t('total')} (${currentCurrency})`,
            'SKU / Barcode',
            'Min Stock',
            'Location',
            'Supplier',
            'Expiry Date',
            'Notes'
        ]
    ];

    itemsToExport.forEach((item, index) => {
        const qty = Number(item.quantity) || 0;
        const price = Number(item.price) || 0;
        const total = (qty * price).toFixed(2);
        data.push([
            index + 1,
            item.category,
            item.productName,
            qty,
            item.unit || 'pcs',
            price.toFixed(2),
            item.costPrice !== null && item.costPrice !== undefined ? Number(item.costPrice).toFixed(2) : '',
            total,
            item.sku || '',
            item.minStock !== null && item.minStock !== undefined ? item.minStock : '',
            item.location || '',
            item.supplier || '',
            item.expiryDate || '',
            item.notes || ''
        ]);
    });

    const fin = calculateFinancials(itemsToExport);
    data.push([]);
    data.push(['', '', 'Subtotal', fin.totalUnits, '', '', '', fin.subtotal.toFixed(2)]);
    if (discountRate > 0) {
        data.push(['', '', `Discount (${discountRate}%)`, '', '', '', '', `-${fin.discountAmt.toFixed(2)}`]);
    }
    if (taxRate > 0) {
        data.push(['', '', `Tax / GST (${taxRate}%)`, '', '', '', '', `+${fin.taxAmt.toFixed(2)}`]);
    }
    data.push(['', '', 'Grand Total', '', '', '', '', fin.grandTotal.toFixed(2)]);

    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Stock");
    XLSX.writeFile(wb, `${shopName}_Stock_${formattedDate}.xlsx`);
    showToast('Excel report exported.', 'success');
}

function downloadSampleTemplate() {
    const headers = [
        'Category', 'Product Name', 'Quantity', 'Unit', 'Price',
        'Cost Price', 'SKU / Barcode', 'Min Stock', 'Location', 'Supplier', 'Expiry Date', 'Notes'
    ];
    const sampleRow = [
        'Electronics', 'Wireless Mouse', 25, 'pcs', 499,
        350, 'SKU-1001', 5, 'Rack A-2', 'LogiTech Distributors', '', 'Sample item'
    ];

    if (typeof XLSX !== 'undefined') {
        const ws = XLSX.utils.aoa_to_sheet([headers, sampleRow]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Template');
        XLSX.writeFile(wb, 'Stock_Import_Template.xlsx');
        showToast('Sample Excel template downloaded.', 'success');
        return;
    }

    const csv = [headers.join(','), sampleRow.join(',')].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Stock_Import_Template.csv';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Sample CSV template downloaded.', 'success');
}

function importFromExcel(file) {
    if (typeof XLSX === 'undefined') {
        showToast('Excel library not loaded (check internet connection).', 'error');
        return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = new Uint8Array(e.target.result);
            const workbook = XLSX.read(data, { type: 'array' });
            const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
            const rows = XLSX.utils.sheet_to_json(firstSheet, { defval: '' });

            if (!rows || rows.length === 0) {
                showToast('No rows found in the uploaded file.', 'warning');
                return;
            }

            let importedCount = 0;
            rows.forEach(rawRow => {
                const normalized = {};
                Object.keys(rawRow).forEach(k => {
                    normalized[k.trim().toLowerCase()] = rawRow[k];
                });

                const getField = (keys) => {
                    for (const k of keys) {
                        for (const nk of Object.keys(normalized)) {
                            if (nk === k || nk.includes(k)) {
                                if (normalized[nk] !== '' && normalized[nk] !== undefined) {
                                    return normalized[nk];
                                }
                            }
                        }
                    }
                    return '';
                };

                const productName = String(getField(['product name', 'product', 'item', 'name', 'ઉત્પાદન', 'उत्पाद'])).trim();
                if (!productName) return;
                const lowerName = productName.toLowerCase();
                if (lowerName === 'subtotal' || lowerName === 'grand total' || lowerName.startsWith('discount') || lowerName.startsWith('tax')) {
                    return;
                }

                const category = String(getField(['category', 'વર્ગ', 'श्रेणी']) || 'General').trim();
                const quantity = parseInt(getField(['quantity', 'qty', 'જથ્થો', 'मात्रा']), 10);
                const price = parseFloat(getField(['price', 'rate', 'કિંમત', 'मूल्य']));

                if (isNaN(quantity) || quantity < 0 || isNaN(price) || price < 0) return;

                const costRaw = getField(['cost price', 'costprice', 'cost']);
                const costPrice = costRaw !== '' && !isNaN(parseFloat(costRaw)) ? Math.max(0, parseFloat(costRaw)) : null;
                const unit = String(getField(['unit', 'એકમ', 'इकाई']) || 'pcs').trim();
                const location = String(getField(['location', 'rack', 'shelf', 'bin']) || '').trim();
                const sku = String(getField(['sku', 'barcode']) || '').trim();
                const minStockRaw = getField(['min stock', 'minstock', 'alert']);
                const minStock = minStockRaw !== '' && !isNaN(parseInt(minStockRaw, 10)) ? parseInt(minStockRaw, 10) : null;
                const supplier = String(getField(['supplier', 'vendor']) || '').trim();
                const expiryDate = String(getField(['expiry', 'exp']) || '').trim();
                const notes = String(getField(['notes', 'remark']) || '').trim();

                const mergeToggle = document.getElementById('mergeDuplicatesCheck');
                const shouldMerge = mergeToggle && mergeToggle.checked;
                addCategory(category);
                if (shouldMerge) {
                    const existing = findMatchingStockItem(category, productName, sku);
                    if (existing) {
                        existing.quantity = (Number(existing.quantity) || 0) + quantity;
                        existing.price = price;
                        if (costPrice !== null) existing.costPrice = costPrice;
                        if (location) existing.location = location;
                        if (supplier) existing.supplier = supplier;
                        importedCount++;
                        return;
                    }
                }
                stockItems.push({
                    id: Date.now().toString() + Math.random().toString(36).slice(2, 6),
                    category,
                    productName,
                    quantity,
                    unit,
                    price,
                    costPrice,
                    location,
                    minStock,
                    sku,
                    supplier,
                    expiryDate,
                    notes
                });
                importedCount++;
            });

            if (importedCount > 0) {
                saveToLocalStorage();
                logHistory('IMPORT', `Imported ${importedCount} item(s) from "${file.name}"`);
                renderStockItems();
                showToast(`Successfully imported ${importedCount} item(s).`, 'success');
            } else {
                showToast('No valid product rows found. Ensure columns include Product Name, Quantity, and Price.', 'warning');
            }
        } catch (err) {
            showToast('Failed to read file. Please check the Excel/CSV format.', 'error');
        }
    };
    reader.readAsArrayBuffer(file);
}

function exportToPDF() {
    const itemsToExport = getExportItems();
    if (itemsToExport.length === 0) {
        showToast(t('noItems'), 'warning');
        return;
    }
    if (!window.jspdf || !window.jspdf.jsPDF) {
        showToast('PDF library not loaded (check internet connection).', 'error');
        return;
    }

    const shopName = shopNameInput.value || "Stock Management";
    const now = new Date();
    const formattedDate = now.toLocaleDateString();

    const pageSize = document.getElementById('pdfPageSize').value || 'a4';
    const orientation = document.getElementById('pdfOrientation').value || 'portrait';
    const colorScheme = document.getElementById('pdfColorScheme').value || 'default';

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({
        orientation: orientation,
        unit: 'mm',
        format: pageSize
    });

    let headerColor, textColor;
    switch (colorScheme) {
        case 'professional':
            headerColor = [44, 62, 80];
            textColor = [52, 73, 94];
            break;
        case 'colorful':
            headerColor = [142, 68, 173];
            textColor = [41, 128, 185];
            break;
        default:
            headerColor = [67, 97, 238];
            textColor = [0, 0, 0];
    }

    doc.setFontSize(18);
    doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
    doc.text(shopName, doc.internal.pageSize.width / 2, 15, { align: 'center' });

    doc.setFontSize(12);
    doc.setTextColor(textColor[0], textColor[1], textColor[2]);
    doc.text('Stock Inventory Report', doc.internal.pageSize.width / 2, 22, { align: 'center' });
    doc.text(`Generated on: ${formattedDate}`, doc.internal.pageSize.width / 2, 29, { align: 'center' });

    doc.setFontSize(10);
    doc.text(`Language: ${currentLanguage.toUpperCase()}`, doc.internal.pageSize.width - 20, 10, { align: 'right' });

    const tableData = itemsToExport.map((item, index) => {
        const qty = Number(item.quantity) || 0;
        const price = Number(item.price) || 0;
        const total = qty * price;
        const nameLabel = item.sku ? `${item.productName} [${item.sku}]` : item.productName;
        return [
            index + 1,
            item.category,
            nameLabel,
            `${qty} ${item.unit || 'pcs'}`,
            formatMoney(price, true),
            formatMoney(total, true)
        ];
    });

    // Use English headers for jsPDF Helvetica compatibility when non-Latin scripts are active
    const pdfHeaders = currentLanguage === 'en'
        ? ['#', 'Category', 'Product Name', 'Quantity', 'Price', 'Total']
        : ['#', 'Category', 'Product Name', 'Quantity', 'Price', 'Total'];

    doc.autoTable({
        head: [pdfHeaders],
        body: tableData,
        startY: 35,
        theme: 'grid',
        styles: {
            fontSize: 9.5,
            cellPadding: 3,
            textColor: [0, 0, 0]
        },
        headStyles: {
            fillColor: headerColor,
            textColor: [255, 255, 255],
            fontStyle: 'bold'
        },
        alternateRowStyles: {
            fillColor: [245, 245, 245]
        },
        columnStyles: {
            0: { cellWidth: 10 },
            3: { halign: 'center' },
            4: { halign: 'right' },
            5: { halign: 'right' }
        }
    });

    // Summary block after table
    const fin = calculateFinancials(itemsToExport);
    let y = (doc.lastAutoTable?.finalY || 40) + 8;
    const rightX = doc.internal.pageSize.width - 14;
    if (y > doc.internal.pageSize.height - 35) {
        doc.addPage();
        y = 20;
    }

    doc.setFontSize(10);
    doc.setTextColor(40, 40, 40);
    doc.text(`Total Items: ${itemsToExport.length}   |   Total Qty: ${fin.totalUnits}`, 14, y);
    doc.text(`Subtotal: ${formatMoney(fin.subtotal, true)}`, rightX, y, { align: 'right' });

    if (discountRate > 0) {
        y += 6;
        doc.text(`Discount (${discountRate}%): -${formatMoney(fin.discountAmt, true)}`, rightX, y, { align: 'right' });
    }
    if (taxRate > 0) {
        y += 6;
        doc.text(`Tax / GST (${taxRate}%): +${formatMoney(fin.taxAmt, true)}`, rightX, y, { align: 'right' });
    }
    y += 7;
    doc.setFontSize(12);
    doc.setTextColor(headerColor[0], headerColor[1], headerColor[2]);
    doc.text(`Grand Total: ${formatMoney(fin.grandTotal, true)}`, rightX, y, { align: 'right' });

    const pageCount = doc.internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(9);
        doc.setTextColor(100, 100, 100);
        doc.text('Generated by Stock Management System', doc.internal.pageSize.width / 2, doc.internal.pageSize.height - 10, { align: 'center' });
        doc.text(`Page ${i} of ${pageCount}`, doc.internal.pageSize.width - 20, doc.internal.pageSize.height - 10, { align: 'right' });
    }

    doc.save(`${shopName}_Stock_${formattedDate.replace(/\//g, '-')}.pdf`);
    pdfOptions.style.display = 'none';
    showToast('PDF report generated.', 'success');
}

// JSON Backup & Restore
function exportJsonBackup() {
    const payload = {
        version: 2,
        exportedAt: new Date().toISOString(),
        shopName: shopNameInput.value || '',
        language: currentLanguage,
        currency: currentCurrency,
        taxRate,
        discountRate,
        accentColor: currentAccent,
        tableDensity: isCompactTable ? 'compact' : 'comfortable',
        categories,
        stockItems,
        reports,
        stockHistory
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `StockBackup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('Full JSON backup downloaded.', 'success');
}

function importJsonBackup(file) {
    const mode = document.getElementById('restoreModeSelect').value || 'merge';
    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const parsed = JSON.parse(e.target.result);
            if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON');

            const incomingCategories = Array.isArray(parsed.categories) ? parsed.categories : [];
            const incomingItems = Array.isArray(parsed.stockItems) ? parsed.stockItems : [];
            const incomingReports = Array.isArray(parsed.reports) ? parsed.reports : [];
            const incomingHistory = Array.isArray(parsed.stockHistory) ? parsed.stockHistory : [];

            if (mode === 'replace') {
                categories = [...incomingCategories];
                stockItems = incomingItems.map(i => ({ ...i }));
                reports = incomingReports.map(r => ({ ...r }));
                stockHistory = incomingHistory.map(h => ({ ...h }));
                if (parsed.shopName !== undefined) shopNameInput.value = parsed.shopName;
                if (parsed.language) {
                    currentLanguage = parsed.language;
                    document.getElementById('language').value = currentLanguage;
                }
                if (parsed.currency) {
                    currentCurrency = parsed.currency;
                    currencySelect.value = currentCurrency;
                }
                if (parsed.taxRate !== undefined) {
                    taxRate = Number(parsed.taxRate) || 0;
                    taxRateInput.value = taxRate;
                }
                if (parsed.discountRate !== undefined) {
                    discountRate = Number(parsed.discountRate) || 0;
                    discountRateInput.value = discountRate;
                }
                if (parsed.accentColor) applyAccentColor(parsed.accentColor);
                if (parsed.tableDensity) applyTableDensity(parsed.tableDensity === 'compact');
                isViewingReport = false;
                currentReportId = null;
            } else {
                incomingCategories.forEach(c => {
                    if (c && !categories.includes(c)) categories.push(c);
                });
                const existingItemIds = new Set(stockItems.map(i => i.id));
                incomingItems.forEach(i => {
                    const copy = { ...i };
                    if (existingItemIds.has(copy.id)) {
                        copy.id = Date.now().toString() + Math.random().toString(36).slice(2, 6);
                    }
                    stockItems.push(copy);
                    if (copy.category && !categories.includes(copy.category)) categories.push(copy.category);
                });
                const existingReportIds = new Set(reports.map(r => r.id));
                incomingReports.forEach(r => {
                    const copy = { ...r };
                    if (existingReportIds.has(copy.id)) {
                        copy.id = Date.now().toString() + Math.random().toString(36).slice(2, 6);
                    }
                    reports.push(copy);
                });
                stockHistory = [...incomingHistory, ...stockHistory].slice(0, 200);
            }

            saveToLocalStorage();
            updateCategorySelect();
            updateViewingUI();
            changeLanguage();
            document.getElementById('backupModal').classList.remove('active');
            logHistory('IMPORT', `Restored backup (${mode}) from "${file.name}"`);
            showToast(`Backup restored (${mode} mode).`, 'success');
        } catch (err) {
            showToast('Invalid backup JSON file.', 'error');
        }
    };
    reader.readAsText(file);
}

// Render History
function renderHistory() {
    const list = document.getElementById('historyList');
    if (stockHistory.length === 0) {
        list.innerHTML = `<p class="muted-text" style="text-align:center; padding: 20px;">No activity logged yet.</p>`;
        return;
    }
    list.innerHTML = stockHistory.map(h => `
        <div class="history-item type-${escapeHtml((h.type || 'info').toLowerCase())}">
            <div>
                <strong>[${escapeHtml(h.type)}]</strong> ${escapeHtml(h.description)}
            </div>
            <span class="history-time">${escapeHtml(h.timestamp)}</span>
        </div>
    `).join('');
}

// Barcode Scanner
function openBarcodeModal() {
    const modal = document.getElementById('barcodeModal');
    const statusEl = document.getElementById('barcodeStatus');
    const manualInput = document.getElementById('manualBarcodeInput');
    manualInput.value = '';
    modal.classList.add('active');
    setTimeout(() => manualInput.focus(), 100);

    if (typeof Html5Qrcode === 'undefined') {
        statusEl.textContent = 'Camera scanner library unavailable offline. You can type or use a USB barcode scanner below.';
        return;
    }

    statusEl.textContent = 'Starting camera...';
    try {
        html5QrCodeInstance = new Html5Qrcode("barcodeReader");
        html5QrCodeInstance.start(
            { facingMode: "environment" },
            { fps: 10, qrbox: { width: 220, height: 140 } },
            (decodedText) => {
                applyScannedBarcode(decodedText);
            },
            () => { }
        ).then(() => {
            isScannerRunning = true;
            statusEl.textContent = 'Point camera at a barcode or QR code.';
        }).catch(() => {
            isScannerRunning = false;
            statusEl.textContent = 'Camera access denied or unavailable. Use manual/USB barcode input below.';
        });
    } catch (err) {
        statusEl.textContent = 'Camera unavailable. Use manual/USB barcode input below.';
    }
}

function closeBarcodeModal() {
    const modal = document.getElementById('barcodeModal');
    if (html5QrCodeInstance && isScannerRunning) {
        html5QrCodeInstance.stop().then(() => {
            html5QrCodeInstance.clear();
            isScannerRunning = false;
        }).catch(() => {
            isScannerRunning = false;
        });
    }
    modal.classList.remove('active');
}

function applyScannedBarcode(code) {
    extraFieldsPanel.style.display = 'flex';
    document.getElementById('productSku').value = code;

    // Smart lookup if SKU already exists in stockItems
    const existing = stockItems.find(i => i.sku && i.sku.toLowerCase() === code.toLowerCase());
    if (existing) {
        categorySelect.value = existing.category;
        document.getElementById('productName').value = existing.productName;
        document.getElementById('unitSelect').value = existing.unit || 'pcs';
        document.getElementById('price').value = existing.price;
        document.getElementById('costPrice').value = (existing.costPrice !== null && existing.costPrice !== undefined) ? existing.costPrice : '';
        document.getElementById('productLocation').value = existing.location || '';
        document.getElementById('supplierName').value = existing.supplier || '';
        showToast(`Matched existing SKU "${code}": ${existing.productName}`, 'info');
    } else {
        showToast(`Barcode "${code}" applied to SKU field.`, 'success');
    }
    closeBarcodeModal();
}

// =========================================================
// Auto Reorder / Purchase List
// =========================================================

function getReorderItems() {
    return stockItems
        .filter(item => isLowStock(item) || isOutOfStock(item))
        .map(item => {
            const target = item.minStock ? Math.max(1, Number(item.minStock) * 2) : 10;
            const suggestedQty = Math.max(1, target - (Number(item.quantity) || 0));
            return {
                ...item,
                suggestedQty,
                supplierGroup: (item.supplier || '').trim() || 'Unspecified Supplier'
            };
        });
}

function openReorderModal() {
    const container = document.getElementById('reorderListContent');
    const items = getReorderItems();

    if (items.length === 0) {
        container.innerHTML = `<p class="muted-text" style="text-align:center; padding: 24px;">All stock items are above their low-stock thresholds.</p>`;
    } else {
        const grouped = {};
        items.forEach(item => {
            if (!grouped[item.supplierGroup]) grouped[item.supplierGroup] = [];
            grouped[item.supplierGroup].push(item);
        });

        container.innerHTML = Object.entries(grouped).map(([supplier, list]) => `
            <div class="reorder-group">
                <div class="reorder-group-header">
                    <span><i class="fas fa-truck"></i> ${escapeHtml(supplier)}</span>
                    <span>${list.length} item(s)</span>
                </div>
                ${list.map(it => `
                    <div class="reorder-row">
                        <div>
                            <strong>${escapeHtml(it.productName)}</strong>
                            <span class="muted-text">(${escapeHtml(it.category)})</span>
                            ${it.sku ? `<span class="meta-pill">${escapeHtml(it.sku)}</span>` : ''}
                        </div>
                        <div style="text-align:right;">
                            <span class="status-badge ${isOutOfStock(it) ? 'out' : 'low'}">Current: ${it.quantity} ${escapeHtml(it.unit || 'pcs')}</span>
                            <span class="unit-badge" style="margin-left:6px;">Order: +${it.suggestedQty} ${escapeHtml(it.unit || 'pcs')}</span>
                        </div>
                    </div>
                `).join('')}
            </div>
        `).join('');
    }
    document.getElementById('reorderModal').classList.add('active');
}

function copyReorderText() {
    const items = getReorderItems();
    if (items.length === 0) {
        showToast('No items need reordering.', 'info');
        return;
    }
    const shopName = shopNameInput.value || 'Stock Management';
    const lines = [`*${shopName} — Reorder List (${new Date().toLocaleDateString()})*`, ''];
    items.forEach((it, i) => {
        lines.push(`${i + 1}. ${it.productName} (${it.supplierGroup}) — Current: ${it.quantity} ${it.unit || 'pcs'} | Reorder: +${it.suggestedQty}`);
    });
    const text = lines.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Reorder list copied to clipboard.', 'success');
        }).catch(() => {
            showToast('Could not copy automatically.', 'warning');
        });
    } else {
        showToast('Clipboard not supported in this browser.', 'warning');
    }
}

function exportReorderExcel() {
    const items = getReorderItems();
    if (items.length === 0) {
        showToast('No items need reordering.', 'info');
        return;
    }
    if (typeof XLSX === 'undefined') {
        showToast('Excel library not loaded.', 'error');
        return;
    }
    const data = [['Supplier', 'Category', 'Product Name', 'SKU', 'Current Qty', 'Min Stock', 'Suggested Reorder', 'Unit']];
    items.forEach(it => {
        data.push([
            it.supplierGroup,
            it.category,
            it.productName,
            it.sku || '',
            it.quantity,
            it.minStock !== null && it.minStock !== undefined ? it.minStock : '',
            it.suggestedQty,
            it.unit || 'pcs'
        ]);
    });
    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'ReorderList');
    XLSX.writeFile(wb, `Reorder_List_${new Date().toISOString().slice(0, 10)}.xlsx`);
    showToast('Reorder Excel exported.', 'success');
}

// =========================================================
// Quick Sale / Stock-Out Billing
// =========================================================

function openQuickSaleModal() {
    saleCart = [];
    const select = document.getElementById('saleProductSelect');
    select.innerHTML = '';
    const available = stockItems.filter(i => Number(i.quantity) > 0);
    if (available.length === 0) {
        select.innerHTML = '<option value="">No in-stock items available</option>';
    } else {
        available.forEach(item => {
            const opt = document.createElement('option');
            opt.value = item.id;
            opt.textContent = `${item.productName} (${item.quantity} ${item.unit || 'pcs'} @ ${formatMoney(item.price)})`;
            select.appendChild(opt);
        });
    }
    document.getElementById('saleQtyInput').value = 1;
    renderSaleCart();
    document.getElementById('quickSaleModal').classList.add('active');
}

function addToSaleCart() {
    const id = document.getElementById('saleProductSelect').value;
    const qty = parseInt(document.getElementById('saleQtyInput').value, 10);
    const item = stockItems.find(i => i.id === id);
    if (!item) {
        showToast('Select an in-stock product.', 'warning');
        return;
    }
    if (isNaN(qty) || qty <= 0) {
        showToast('Enter a valid quantity.', 'warning');
        return;
    }
    const existing = saleCart.find(c => c.id === id);
    const currentInCart = existing ? existing.qty : 0;
    if (currentInCart + qty > Number(item.quantity)) {
        showToast(`Only ${item.quantity} ${item.unit || 'pcs'} available in stock.`, 'warning');
        return;
    }
    if (existing) {
        existing.qty += qty;
    } else {
        saleCart.push({
            id: item.id,
            productName: item.productName,
            price: Number(item.price) || 0,
            unit: item.unit || 'pcs',
            qty
        });
    }
    renderSaleCart();
}

function removeFromSaleCart(id) {
    saleCart = saleCart.filter(c => c.id !== id);
    renderSaleCart();
}

function renderSaleCart() {
    const list = document.getElementById('saleCartList');
    const summaryBox = document.getElementById('saleSummaryBox');
    const completeBtn = document.getElementById('completeSaleBtn');
    const printBtn = document.getElementById('printSaleReceiptBtn');
    const waBtn = document.getElementById('whatsappSaleBtn');

    if (saleCart.length === 0) {
        list.innerHTML = `<p class="muted-text" style="text-align:center; padding: 18px;">Add items above to build a quick sale / stock-out receipt.</p>`;
        summaryBox.style.display = 'none';
        completeBtn.disabled = true;
        printBtn.disabled = true;
        if (waBtn) waBtn.disabled = true;
        return;
    }

    list.innerHTML = saleCart.map(c => `
        <div class="sale-cart-row">
            <div>
                <strong>${escapeHtml(c.productName)}</strong>
                <span class="muted-text">(${c.qty} ${escapeHtml(c.unit)} × ${formatMoney(c.price)})</span>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <strong>${formatMoney(c.qty * c.price)}</strong>
                <button type="button" class="btn btn-sm btn-outline-danger" onclick="removeFromSaleCart('${c.id}')"><i class="fas fa-times"></i></button>
            </div>
        </div>
    `).join('');

    const subtotal = saleCart.reduce((sum, c) => sum + c.qty * c.price, 0);
    const disc = subtotal * ((Number(discountRate) || 0) / 100);
    const tax = Math.max(0, subtotal - disc) * ((Number(taxRate) || 0) / 100);
    const total = Math.max(0, subtotal - disc) + tax;

    summaryBox.innerHTML = `
        <span>Total Items: ${saleCart.reduce((s, c) => s + c.qty, 0)}</span>
        <span>Payable Total: ${formatMoney(total)}</span>
    `;
    summaryBox.style.display = 'flex';
    completeBtn.disabled = false;
    printBtn.disabled = false;
    if (waBtn) waBtn.disabled = false;
}

function completeQuickSale() {
    if (saleCart.length === 0) return;
    const snapshot = createStockSnapshot();
    let totalSold = 0;

    saleCart.forEach(c => {
        const item = stockItems.find(i => i.id === c.id);
        if (item) {
            item.quantity = Math.max(0, Number(item.quantity) - c.qty);
            totalSold += c.qty;
        }
    });

    const subtotal = saleCart.reduce((sum, c) => sum + c.qty * c.price, 0);
    saveToLocalStorage();
    logHistory('STOCK_OUT', `Quick Sale completed: ${totalSold} unit(s), value ${formatMoney(subtotal)}`);
    renderStockItems();
    document.getElementById('quickSaleModal').classList.remove('active');
    playFeedbackBeep(820, 0.09);
    showToast(`Sale completed (${totalSold} units deducted).`, 'success', () => restoreStockSnapshot(snapshot, 'Quick Sale'));
}

function printSaleReceipt() {
    if (saleCart.length === 0) return;
    const shop = shopNameInput.value || 'Stock Management';
    const subtotal = saleCart.reduce((sum, c) => sum + c.qty * c.price, 0);
    const disc = subtotal * ((Number(discountRate) || 0) / 100);
    const tax = Math.max(0, subtotal - disc) * ((Number(taxRate) || 0) / 100);
    const grand = Math.max(0, subtotal - disc) + tax;

    const rowsHtml = saleCart.map((c, idx) => `
        <tr>
            <td>${idx + 1}</td>
            <td>${escapeHtml(c.productName)}</td>
            <td style="text-align:center;">${c.qty} ${escapeHtml(c.unit)}</td>
            <td style="text-align:right;">${formatMoney(c.price)}</td>
            <td style="text-align:right;">${formatMoney(c.qty * c.price)}</td>
        </tr>
    `).join('');

    const win = window.open('', '_blank', 'width=640,height=720');
    if (!win) {
        showToast('Popup blocked — allow popups to print receipt.', 'warning');
        return;
    }
    win.document.write(`<!DOCTYPE html><html><head><title>Receipt - ${escapeHtml(shop)}</title>
        <style>body{font-family:sans-serif;padding:24px;color:#111}h2{margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{border:1px solid #ccc;padding:8px;font-size:14px}th{background:#f4f4f4}.totals{text-align:right;font-size:15px}</style>
        </head><body>
        <h2>${escapeHtml(shop)}</h2>
        <div>Sale Receipt · ${new Date().toLocaleString()}</div>
        <table><thead><tr><th>#</th><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody>${rowsHtml}</tbody></table>
        <div class="totals">
            <div>Subtotal: ${formatMoney(subtotal)}</div>
            ${discountRate > 0 ? `<div>Discount (${discountRate}%): -${formatMoney(disc)}</div>` : ''}
            ${taxRate > 0 ? `<div>Tax (${taxRate}%): +${formatMoney(tax)}</div>` : ''}
            <h3>Grand Total: ${formatMoney(grand)}</h3>
        </div>
        <script>window.onload=function(){window.print();}</script></body></html>`);
    win.document.close();
}

// =========================================================
// Compare Reports & Visual Summary
// =========================================================

function openCompareReportsModal() {
    const selA = document.getElementById('compareReportA');
    const selB = document.getElementById('compareReportB');
    const options = [
        `<option value="__current__">Current Stock List (${stockItems.length} items)</option>`,
        ...reports.map(r => `<option value="${escapeHtml(r.id)}">${escapeHtml(r.name)} (${escapeHtml(r.date)})</option>`)
    ];
    selA.innerHTML = options.join('');
    selB.innerHTML = options.join('');
    if (reports.length >= 1) {
        selA.value = reports[0].id;
        selB.value = reports.length >= 2 ? reports[1].id : '__current__';
    }
    renderReportComparison();
    document.getElementById('compareReportsModal').classList.add('active');
}

function getSnapshotItems(key) {
    if (key === '__current__') return { name: 'Current Stock List', items: stockItems };
    const rep = reports.find(r => r.id === key);
    return rep ? { name: rep.name, items: rep.items || [] } : { name: 'Unknown', items: [] };
}

function renderReportComparison() {
    const body = document.getElementById('compareResultBody');
    const snapA = getSnapshotItems(document.getElementById('compareReportA').value);
    const snapB = getSnapshotItems(document.getElementById('compareReportB').value);

    const calc = (items) => ({
        count: items.length,
        qty: items.reduce((s, i) => s + (Number(i.quantity) || 0), 0),
        val: items.reduce((s, i) => s + (Number(i.quantity) || 0) * (Number(i.price) || 0), 0)
    });

    const a = calc(snapA.items);
    const b = calc(snapB.items);
    const diffCount = b.count - a.count;
    const diffQty = b.qty - a.qty;
    const diffVal = b.val - a.val;
    const maxVal = Math.max(a.val, b.val, 1);

    const fmtDiff = (num, isMoney = false) => {
        const cls = num > 0 ? 'diff-pos' : num < 0 ? 'diff-neg' : '';
        const sign = num > 0 ? '+' : '';
        const text = isMoney ? formatMoney(num) : String(num);
        return `<span class="${cls}">${sign}${text}</span>`;
    };

    body.innerHTML = `
        <div class="compare-grid">
            <div class="compare-stat"><span>Items (${escapeHtml(snapA.name)} → ${escapeHtml(snapB.name)})</span><strong>${a.count} → ${b.count} (${fmtDiff(diffCount)})</strong></div>
            <div class="compare-stat"><span>Total Qty Change</span><strong>${a.qty} → ${b.qty} (${fmtDiff(diffQty)})</strong></div>
            <div class="compare-stat"><span>Stock Value Change</span><strong>${formatMoney(a.val)} → ${formatMoney(b.val)} (${fmtDiff(diffVal, true)})</strong></div>
        </div>
        <div class="compare-chart">
            <strong>Visual Stock Value Comparison</strong>
            <div class="compare-bar-row">
                <span class="compare-bar-label">${escapeHtml(snapA.name)}</span>
                <div class="compare-bar-track"><div class="compare-bar-fill" style="width:${Math.round((a.val / maxVal) * 100)}%;"></div></div>
                <span>${formatMoney(a.val)}</span>
            </div>
            <div class="compare-bar-row">
                <span class="compare-bar-label">${escapeHtml(snapB.name)}</span>
                <div class="compare-bar-track"><div class="compare-bar-fill" style="width:${Math.round((b.val / maxVal) * 100)}%; background: var(--success);"></div></div>
                <span>${formatMoney(b.val)}</span>
            </div>
        </div>
    `;
}

// LocalStorage Persistence
function saveToLocalStorage() {
    localStorage.setItem('stockItems', JSON.stringify(stockItems));
    localStorage.setItem('categories', JSON.stringify(categories));
    localStorage.setItem('reports', JSON.stringify(reports));
    localStorage.setItem('stockHistory', JSON.stringify(stockHistory));
    localStorage.setItem('currentReportId', currentReportId ? currentReportId : '');
    localStorage.setItem('isViewingReport', JSON.stringify(isViewingReport));
    localStorage.setItem('shopName', shopNameInput.value || '');
    localStorage.setItem('currentLanguage', currentLanguage);
    localStorage.setItem('currency', currentCurrency);
    localStorage.setItem('taxRate', String(taxRate));
    localStorage.setItem('discountRate', String(discountRate));
    localStorage.setItem('accentColor', currentAccent);
    localStorage.setItem('tableDensity', isCompactTable ? 'compact' : 'comfortable');
    localStorage.setItem('uiMode', currentUiMode);
    localStorage.setItem('largeTextMode', String(isLargeText));
    localStorage.setItem('soundEnabled', String(isSoundEnabled));
}

function loadFromLocalStorage() {
    try {
        const savedStockItems = localStorage.getItem('stockItems');
        const savedCategories = localStorage.getItem('categories');
        const savedReports = localStorage.getItem('reports');
        const savedHistory = localStorage.getItem('stockHistory');
        const savedCurrentReportId = localStorage.getItem('currentReportId');
        const savedIsViewingReport = localStorage.getItem('isViewingReport');
        const savedShopName = localStorage.getItem('shopName');
        const savedLang = localStorage.getItem('currentLanguage');
        const savedCurrency = localStorage.getItem('currency');
        const savedTaxRate = localStorage.getItem('taxRate');
        const savedDiscountRate = localStorage.getItem('discountRate');
        const savedAnalyticsCollapsed = localStorage.getItem('analyticsCollapsed');
        const savedAccent = localStorage.getItem('accentColor');
        const savedDensity = localStorage.getItem('tableDensity');
        const savedUiMode = localStorage.getItem('uiMode');
        const savedLargeText = localStorage.getItem('largeTextMode');
        const savedSound = localStorage.getItem('soundEnabled');

        if (savedStockItems) stockItems = JSON.parse(savedStockItems) || [];
        if (savedCategories) categories = JSON.parse(savedCategories) || [];
        if (savedReports) reports = JSON.parse(savedReports) || [];
        if (savedHistory) stockHistory = JSON.parse(savedHistory) || [];
        if (savedCurrentReportId && savedCurrentReportId !== 'null') currentReportId = savedCurrentReportId;
        if (savedIsViewingReport) isViewingReport = Boolean(JSON.parse(savedIsViewingReport));
        if (savedShopName !== null) shopNameInput.value = savedShopName;
        if (savedLang && translations[savedLang]) currentLanguage = savedLang;
        if (savedCurrency) currentCurrency = savedCurrency;
        if (savedTaxRate !== null) taxRate = parseFloat(savedTaxRate) || 0;
        if (savedDiscountRate !== null) discountRate = parseFloat(savedDiscountRate) || 0;
        if (savedAccent && ACCENT_THEMES[savedAccent]) currentAccent = savedAccent;
        if (savedDensity === 'compact') isCompactTable = true;
        if (savedUiMode === 'simple' || savedUiMode === 'pro') currentUiMode = savedUiMode;
        if (savedLargeText === 'true') isLargeText = true;
        if (savedSound === 'false') isSoundEnabled = false;

        if (savedAnalyticsCollapsed === 'true') {
            analyticsBody.style.display = 'none';
            toggleAnalyticsBtn.innerHTML = '<i class="fas fa-chevron-down"></i>';
        }
    } catch (e) {
        // Ignore malformed storage entries safely
    }
}

function openRenameReportModal(id) {
    const rep = reports.find(r => r.id === id);
    if (!rep) return;
    document.getElementById('renameReportId').value = id;
    document.getElementById('renameReportInput').value = rep.name;
    document.getElementById('renameReportModal').classList.add('active');
    setTimeout(() => document.getElementById('renameReportInput').focus(), 100);
}

function confirmRenameSavedReport() {
    const id = document.getElementById('renameReportId').value;
    const newName = document.getElementById('renameReportInput').value.trim();
    if (!newName) {
        showToast('Report name cannot be empty.', 'warning');
        return;
    }
    const rep = reports.find(r => r.id === id);
    if (rep) {
        rep.name = newName;
        saveToLocalStorage();
        renderReports();
        updateViewingUI();
        showToast(`Renamed report to "${newName}".`, 'success');
    }
    document.getElementById('renameReportModal').classList.remove('active');
}

function printReorderList() {
    const items = getReorderItems();
    if (items.length === 0) {
        showToast('No items need reordering.', 'info');
        return;
    }
    const shop = shopNameInput.value || 'Stock Management';
    const rowsHtml = items.map((it, i) => `
        <tr>
            <td>${i + 1}</td>
            <td>${escapeHtml(it.supplierGroup)}</td>
            <td>${escapeHtml(it.productName)}</td>
            <td style="text-align:center;">${it.quantity} ${escapeHtml(it.unit || 'pcs')}</td>
            <td style="text-align:center;">+${it.suggestedQty} ${escapeHtml(it.unit || 'pcs')}</td>
        </tr>
    `).join('');

    const win = window.open('', '_blank', 'width=720,height=720');
    if (!win) {
        showToast('Popup blocked — allow popups to print reorder checklist.', 'warning');
        return;
    }
    win.document.write(`<!DOCTYPE html><html><head><title>Reorder Checklist - ${escapeHtml(shop)}</title>
        <style>body{font-family:sans-serif;padding:24px;color:#111}h2{margin:0 0 4px}table{width:100%;border-collapse:collapse;margin:16px 0}th,td{border:1px solid #ccc;padding:8px;font-size:14px}th{background:#f4f4f4}</style>
        </head><body>
        <h2>${escapeHtml(shop)} — Reorder Checklist</h2>
        <div>Generated on: ${new Date().toLocaleString()}</div>
        <table><thead><tr><th>#</th><th>Supplier</th><th>Product</th><th>Current Stock</th><th>Order Qty</th></tr></thead><tbody>${rowsHtml}</tbody></table>
        <script>window.onload=function(){window.print();}</script></body></html>`);
    win.document.close();
}

function loadDemoData() {
    const snapshot = createStockSnapshot();
    const soonDate = new Date(Date.now() + 3 * 86400000).toISOString().slice(0, 10);
    const demoItems = [
        { category: 'Electronics', productName: 'Wireless Mouse', quantity: 18, price: 650, costPrice: 450, unit: 'pcs', sku: 'EL-101', minStock: 5, location: 'Rack A-1', supplier: 'LogiTech' },
        { category: 'Electronics', productName: 'USB-C Fast Cable', quantity: 3, price: 299, costPrice: 160, unit: 'pcs', sku: 'EL-102', minStock: 10, location: 'Rack A-2', supplier: 'LogiTech' },
        { category: 'Groceries', productName: 'Organic Basmati Rice', quantity: 25, price: 140, costPrice: 105, unit: 'kg', sku: 'GR-201', minStock: 8, location: 'Shelf B-1', supplier: 'AgroFoods' },
        { category: 'Groceries', productName: 'Almond Milk 1L', quantity: 4, price: 220, costPrice: 170, unit: 'ltr', sku: 'GR-202', minStock: 6, location: 'Chiller C-1', supplier: 'AgroFoods', expiryDate: soonDate },
        { category: 'Stationery', productName: 'A4 Copier Paper Ream', quantity: 0, price: 320, costPrice: 250, unit: 'pack', sku: 'ST-301', minStock: 5, location: 'Rack D-3', supplier: 'PaperMart' }
    ];

    demoItems.forEach(d => addStockItem(d.category, d.productName, d.quantity, d.price, { ...d, merge: true }));
    showToast('Sample demo inventory loaded.', 'success', () => restoreStockSnapshot(snapshot, 'Load Demo Data'));
}

// =========================================================
// v2.0 Beginner-Friendly Helpers: Simple/Pro, Big Text, Sound, Presets, Voice, Guide & WhatsApp
// =========================================================

function applyUiMode(mode) {
    currentUiMode = mode === 'simple' ? 'simple' : 'pro';
    const isSimple = currentUiMode === 'simple';
    document.body.classList.toggle('simple-mode', isSimple);

    const banner = document.getElementById('simpleGuideBanner');
    if (banner) banner.style.display = isSimple ? 'flex' : 'none';

    const btn = document.getElementById('uiModeToggleBtn');
    const label = document.getElementById('uiModeLabel');
    if (btn) btn.classList.toggle('active-toggle', isSimple);
    if (label) {
        if (currentLanguage === 'gu') label.textContent = isSimple ? 'પ્રો વ્યુ' : 'સરળ વ્યુ';
        else if (currentLanguage === 'hi') label.textContent = isSimple ? 'प्रो व्यू' : 'सरल व्यू';
        else label.textContent = isSimple ? 'Pro View' : 'Simple View';
    }
}

function applyLargeTextMode(enabled) {
    isLargeText = Boolean(enabled);
    document.body.classList.toggle('large-text-mode', isLargeText);
    const btn = document.getElementById('largeTextBtn');
    if (btn) btn.classList.toggle('active-toggle', isLargeText);
}

function applySoundSetting(enabled) {
    isSoundEnabled = Boolean(enabled);
    const btn = document.getElementById('soundToggleBtn');
    if (btn) {
        btn.classList.toggle('active-toggle', isSoundEnabled);
        const icon = btn.querySelector('i');
        if (icon) icon.className = isSoundEnabled ? 'fas fa-volume-high' : 'fas fa-volume-xmark';
    }
}

function playFeedbackBeep(freq = 660, duration = 0.08) {
    if (!isSoundEnabled) return;
    try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
        setTimeout(() => ctx.close().catch(() => {}), 250);
    } catch (e) {
        // Ignore audio context restrictions cleanly
    }
}

function renderPresetCategories() {
    const row = document.getElementById('presetCategoriesRow');
    if (!row) return;
    const list = PRESET_CATEGORIES[currentLanguage] || PRESET_CATEGORIES.en;
    const labelMap = {
        en: 'Quick Tap:',
        gu: 'ઝડપી વર્ગ:',
        hi: 'तुरंत श्रेणी:'
    };
    const prefix = `<span class="muted-text" style="font-size:0.8rem;font-weight:600;">${escapeHtml(labelMap[currentLanguage] || labelMap.en)}</span>`;
    row.innerHTML = prefix + list.map(cat => `
        <button type="button" class="preset-chip ${categorySelect.value === cat ? 'active' : ''}" data-preset-cat="${escapeHtml(cat)}">
            + ${escapeHtml(cat)}
        </button>
    `).join('');

    row.querySelectorAll('.preset-chip').forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.dataset.presetCat;
            addCategory(name);
            categorySelect.value = name;
            renderPresetCategories();
            showToast(`Category "${name}" selected.`, 'success');
        });
    });
}

function updateHeaderAndGuideLabels() {
    const navMap = {
        en: { guide: 'Help', sell: 'Sell', order: 'Order List', compare: 'Compare', history: 'History', backup: 'Backup', big: 'Big Text', sound: 'Sound', compact: 'Compact', keys: 'Keys', reports: 'Reports', wa: 'Share on WhatsApp', s1: 'Pick a Category', s2: 'Type or Speak Item, Qty & Price', s3: 'Use - / + or Sell / WhatsApp', full: 'Full Guide', pack: 'Box / Pack Helper:' },
        gu: { guide: 'મદદ', sell: 'વેચાણ', order: 'ઓર્ડર યાદી', compare: 'સરખામણી', history: 'ઇતિહાસ', backup: 'બેકઅપ', big: 'મોટા અક્ષર', sound: 'અવાજ', compact: 'નાનું ટેબલ', keys: 'શોર્ટકટ', reports: 'અહેવાલો', wa: 'WhatsApp પર મોકલો', s1: 'વર્ગ પસંદ કરો', s2: 'વસ્તુ બોલો કે લખો, જથ્થો અને ભાવ', s3: '- / + અથવા વેચાણ / WhatsApp વાપરો', full: 'સંપૂર્ણ માર્ગદર્શિકા', pack: 'બોક્સ / પેક કેલ્ક્યુલેટર:' },
        hi: { guide: 'मदद', sell: 'बिक्री', order: 'ऑर्डर सूची', compare: 'तुलना', history: 'इतिहास', backup: 'बैकअप', big: 'बड़ा टेक्स्ट', sound: 'आवाज़', compact: 'कॉम्पैक्ट', keys: 'कुंजियाँ', reports: 'रिपोर्ट', wa: 'WhatsApp पर भेजें', s1: 'श्रेणी चुनें', s2: 'सामान बोलें या लिखें, मात्रा और दाम', s3: '- / + या बिक्री / WhatsApp का उपयोग करें', full: 'पूरा गाइड', pack: 'बॉक्स / पैक कैलकुलेटर:' }
    };
    const l = navMap[currentLanguage] || navMap.en;
    document.getElementById('labelNavGuide').textContent = l.guide;
    document.getElementById('labelNavSell').textContent = l.sell;
    document.getElementById('labelNavOrder').textContent = l.order;
    document.getElementById('labelNavCompare').textContent = l.compare;
    document.getElementById('labelNavHistory').textContent = l.history;
    document.getElementById('labelNavBackup').textContent = l.backup;
    document.getElementById('labelNavBigText').textContent = l.big;
    document.getElementById('labelNavSound').textContent = l.sound;
    document.getElementById('labelNavCompact').textContent = l.compact;
    document.getElementById('labelNavKeys').textContent = l.keys;
    document.getElementById('labelNavReports').textContent = l.reports;
    document.getElementById('btnWhatsappStock').textContent = l.wa;
    document.getElementById('simpleStep1').textContent = l.s1;
    document.getElementById('simpleStep2').textContent = l.s2;
    document.getElementById('simpleStep3').textContent = l.s3;
    document.getElementById('btnSeeGuide').textContent = l.full;
    document.getElementById('packCalcTitle').textContent = l.pack;
    applyUiMode(currentUiMode);
}

function updateLiveItemPreview() {
    const el = document.getElementById('liveItemPreview');
    if (!el) return;
    const qty = parseFloat(document.getElementById('quantity').value);
    const price = parseFloat(document.getElementById('price').value);
    const unit = document.getElementById('unitSelect').value || 'pcs';
    if (!isNaN(qty) && qty >= 0 && !isNaN(price) && price >= 0) {
        el.innerHTML = `<i class="fas fa-check-circle"></i> ${qty} ${escapeHtml(unit)} × ${formatMoney(price)} = <strong>${formatMoney(qty * price)}</strong>`;
        el.style.display = 'inline-flex';
    } else {
        el.style.display = 'none';
    }
}

function startVoiceInput(targetInputId, buttonEl, onText) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
        showToast('Voice typing is supported in Chrome / Edge browsers.', 'warning');
        return;
    }
    const langMap = { en: 'en-IN', gu: 'gu-IN', hi: 'hi-IN' };
    try {
        const recognition = new SpeechRec();
        recognition.lang = langMap[currentLanguage] || 'en-IN';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        if (buttonEl) buttonEl.classList.add('listening');
        showToast('Listening... Speak now.', 'info');

        recognition.onresult = (event) => {
            const spoken = (event.results[0][0].transcript || '').trim();
            const input = document.getElementById(targetInputId);
            if (input && spoken) {
                input.value = spoken;
                if (typeof onText === 'function') onText(spoken);
                showToast(`Heard: "${spoken}"`, 'success');
            }
        };
        recognition.onerror = () => {
            showToast('Could not hear clearly. Please try again.', 'warning');
        };
        recognition.onend = () => {
            if (buttonEl) buttonEl.classList.remove('listening');
        };
        recognition.start();
    } catch (err) {
        if (buttonEl) buttonEl.classList.remove('listening');
        showToast('Microphone access unavailable.', 'warning');
    }
}

function openGuideModal() {
    const guides = {
        en: {
            title: 'How to Use This App (3 Easy Steps)',
            steps: [
                ['Pick or Tap a Category', 'Tap any ready-made category chip (like Kirana, Dairy, Electronics) or type your own category and click Add.'],
                ['Add Your Product', 'Type or click the Microphone button to speak the product name, enter Quantity & Price (or use the Box Calculator), and click Add Stock.'],
                ['Sell, Update & Share', 'Use - / + buttons to update stock, click Sell to make a quick bill, or click Share on WhatsApp / Print anytime!']
            ]
        },
        gu: {
            title: 'આ એપ કેવી રીતે વાપરવી (૩ સરળ પગલાં)',
            steps: [
                ['વર્ગ પસંદ કરો', 'તૈયાર વર્ગ બટન (જેમ કે કરિયાણું, ડેરી) દબાવો અથવા તમારો નવો વર્ગ ઉમેરો.'],
                ['વસ્તુ ઉમેરો', 'માઇક બટન દબાવી બોલો અથવા વસ્તુનું નામ, જથ્થો અને કિંમત લખીને સ્ટોક ઉમેરો દબાવો.'],
                ['વેચાણ અને WhatsApp', '- / + થી જથ્થો બદલો, વેચાણ બટનથી બિલ બનાવો અથવા ૧ ક્લિકમાં WhatsApp પર મોકલો.']
            ]
        },
        hi: {
            title: 'इस ऐप का उपयोग कैसे करें (3 आसान चरण)',
            steps: [
                ['श्रेणी चुनें', 'तैयार श्रेणी बटन (जैसे किराना, डेयरी, इलेक्ट्रॉनिक्स) दबाएं या अपनी नई श्रेणी जोड़ें।'],
                ['सामान जोड़ें', 'माइक बटन दबाकर बोलें या उत्पाद का नाम, मात्रा और मूल्य लिखकर स्टॉक जोड़ें दबाएं।'],
                ['बिक्री और WhatsApp', '- / + से स्टॉक बदलें, बिक्री बटन से बिल बनाएं या एक क्लिक में WhatsApp पर भेजें।']
            ]
        }
    };
    const g = guides[currentLanguage] || guides.en;
    document.getElementById('guideModalTitle').textContent = g.title;
    document.getElementById('guideCardsBody').innerHTML = g.steps.map((s, idx) => `
        <div class="guide-step-card">
            <span class="guide-step-num">${idx + 1}</span>
            <strong>${escapeHtml(s[0])}</strong>
            <p class="muted-text">${escapeHtml(s[1])}</p>
        </div>
    `).join('');
    document.getElementById('guideModal').classList.add('active');
}

function shareOnWhatsApp(text) {
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    const opened = window.open(url, '_blank', 'noopener');
    if (!opened && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('Message copied! Paste it into WhatsApp.', 'info');
        }).catch(() => {});
    }
}

function shareStockOnWhatsApp() {
    const items = getExportItems();
    if (items.length === 0) {
        showToast(t('noItems'), 'warning');
        return;
    }
    const shop = shopNameInput.value || 'Stock Management';
    const fin = calculateFinancials(items);
    const lines = [`*${shop} — Stock List (${new Date().toLocaleDateString()})*`, ''];
    items.slice(0, 40).forEach((it, idx) => {
        lines.push(`${idx + 1}. ${it.productName} — ${it.quantity} ${it.unit || 'pcs'} × ${formatMoney(it.price)} = ${formatMoney(it.quantity * it.price)}`);
    });
    if (items.length > 40) lines.push(`...and ${items.length - 40} more item(s).`);
    lines.push('', `*Total Qty:* ${fin.totalUnits}`, `*Total Value:* ${formatMoney(fin.grandTotal)}`);
    shareOnWhatsApp(lines.join('\n'));
}

function shareReorderOnWhatsApp() {
    const items = getReorderItems();
    if (items.length === 0) {
        showToast('No items need reordering.', 'info');
        return;
    }
    const shop = shopNameInput.value || 'Stock Management';
    const lines = [`*${shop} — Order / Reorder List (${new Date().toLocaleDateString()})*`, ''];
    items.forEach((it, idx) => {
        lines.push(`${idx + 1}. ${it.productName} (${it.supplierGroup}) — Left: ${it.quantity}, Order: +${it.suggestedQty} ${it.unit || 'pcs'}`);
    });
    shareOnWhatsApp(lines.join('\n'));
}

function shareSaleOnWhatsApp() {
    if (saleCart.length === 0) return;
    const shop = shopNameInput.value || 'Stock Management';
    const subtotal = saleCart.reduce((sum, c) => sum + c.qty * c.price, 0);
    const disc = subtotal * ((Number(discountRate) || 0) / 100);
    const tax = Math.max(0, subtotal - disc) * ((Number(taxRate) || 0) / 100);
    const grand = Math.max(0, subtotal - disc) + tax;
    const lines = [`*${shop} — Bill / Receipt (${new Date().toLocaleDateString()})*`, ''];
    saleCart.forEach((c, idx) => {
        lines.push(`${idx + 1}. ${c.productName} (${c.qty} ${c.unit}) = ${formatMoney(c.qty * c.price)}`);
    });
    lines.push('', `*Total Bill:* ${formatMoney(grand)}`);
    shareOnWhatsApp(lines.join('\n'));
}

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    }
});
