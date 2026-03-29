// Constants for Pricing
const PRICE_BW = 2;
const PRICE_COLOR = 5;

// State
let state = {
    fileName: '',
    pages: 0,
    type: 'bw',
    copies: 1,
    price: 0
};

// DOM Elements
const pdfInput = document.getElementById('pdfFile');
const dropArea = document.getElementById('dropArea');
const fileNameDisplay = document.getElementById('fileNameDisplay');
const fileSizeDisplay = document.getElementById('fileSizeDisplay');
const pageCountBadge = document.getElementById('pageCountBadge');
const pageCountSpan = document.getElementById('pageCount');
const printTypeSelect = document.getElementById('printType');
const copiesInput = document.getElementById('copies');
const totalPriceDisplay = document.getElementById('totalPrice');
const placeOrderBtn = document.getElementById('placeOrderBtn');
const ordersBody = document.getElementById('ordersBody');

// Initialize
window.onload = () => {
    fetchOrders();
    setupEventListeners();
};

function setupEventListeners() {
    // File Upload
    pdfInput.addEventListener('change', handleFileUpload);

    // Options Change
    printTypeSelect.addEventListener('change', (e) => {
        state.type = e.target.value;
        calculatePrice();
    });

    copiesInput.addEventListener('input', (e) => {
        state.copies = parseInt(e.target.value) || 1;
        calculatePrice();
    });

    // Place Order
    placeOrderBtn.addEventListener('click', placeOrder);
}

// Handle File Upload & PDF Page Counting
async function handleFileUpload(event) {
    const file = event.target.files[0];
    if (!file || file.type !== 'application/pdf') {
        alert('Please select a valid PDF file.');
        return;
    }

    state.fileName = file.name;
    fileNameDisplay.textContent = file.name;
    fileSizeDisplay.textContent = `${(file.size / 1024 / 1024).toFixed(2)} MB`;

    // PDF Page Counting using pdf.js
    const reader = new FileReader();
    reader.onload = async function() {
        try {
            const typedArray = new Uint8Array(this.result);
            const pdf = await pdfjsLib.getDocument(typedArray).promise;
            
            state.pages = pdf.numPages;
            pageCountSpan.textContent = state.pages;
            pageCountBadge.style.display = 'inline-block';
            
            calculatePrice();
            checkOrderReady();
        } catch (error) {
            console.error('Error reading PDF:', error);
            alert('Failed to read PDF file. It might be corrupted or protected.');
        }
    };
    reader.readAsArrayBuffer(file);
}

// Price Calculation Logic
function calculatePrice() {
    const pricePerPage = state.type === 'bw' ? PRICE_BW : PRICE_COLOR;
    state.price = state.pages * state.copies * pricePerPage;
    
    totalPriceDisplay.textContent = `₹${state.price}`;
}

// Check if order is ready to be placed
function checkOrderReady() {
    if (state.pages > 0 && state.fileName) {
        placeOrderBtn.disabled = false;
    } else {
        placeOrderBtn.disabled = true;
    }
}

// API: Place Order
async function placeOrder() {
    placeOrderBtn.disabled = true;
    placeOrderBtn.textContent = 'Processing...';

    try {
        const response = await fetch('/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(state)
        });

        if (response.ok) {
            alert('Order placed successfully!');
            resetForm();
            fetchOrders();
        } else {
            throw new Error('Failed to save order');
        }
    } catch (error) {
        console.error('Order error:', error);
        alert('Something went wrong. Please try again.');
    } finally {
        placeOrderBtn.disabled = false;
        placeOrderBtn.textContent = 'Place Your Order';
    }
}

// API: Fetch Orders
async function fetchOrders() {
    try {
        const response = await fetch('/api/orders');
        const orders = await response.json();
        
        ordersBody.innerHTML = '';
        if (orders.length === 0) {
            ordersBody.innerHTML = '<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">No orders found.</td></tr>';
            return;
        }

        orders.forEach(order => {
            const date = new Date(order.createdAt).toLocaleDateString();
            const row = `
                <tr>
                    <td title="${order.fileName}">${truncate(order.fileName, 25)}</td>
                    <td>${order.pages}</td>
                    <td class="type-badge ${order.type}">${order.type === 'bw' ? 'B&W' : 'Color'}</td>
                    <td>${order.copies}</td>
                    <td style="font-weight: 600;">₹${order.price}</td>
                    <td>${date}</td>
                </tr>
            `;
            ordersBody.insertAdjacentHTML('beforeend', row);
        });
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

function resetForm() {
    state = { fileName: '', pages: 0, type: 'bw', copies: 1, price: 0 };
    pdfInput.value = '';
    fileNameDisplay.textContent = 'Choose a file or drag it here';
    fileSizeDisplay.textContent = '';
    pageCountBadge.style.display = 'none';
    totalPriceDisplay.textContent = '₹0';
    placeOrderBtn.disabled = true;
}

function truncate(str, n) {
    return (str.length > n) ? str.substr(0, n - 1) + '&hellip;' : str;
}
