import { calcularSubtotal, calcularIva, calcularTotal } from './calculos.js';

// Constante global de la tasa de IVA (12% estándar en Guatemala)
const TASA_IVA_GUATEMALA = 0.12;

// ==========================================
// CASO DE PRUEBA 1: Compra de útiles escolares
// ==========================================
const carritoUtiles: number[] = [15.50, 45.00, 8.25, 120.00]; 

console.log("=== SIMULACIÓN DE COMPRA 1: ÚTILES ESCOLARES ===");
const subtotal1 = calcularSubtotal(carritoUtiles);
const iva1 = calcularIva(subtotal1, TASA_IVA_GUATEMALA);
const total1 = calcularTotal(subtotal1, iva1);

console.log(`Precios en carrito: [${carritoUtiles.join(', ')}]`);
console.log(`Subtotal: Q${subtotal1.toFixed(2)}`);
console.log(`IVA (12%): Q${iva1.toFixed(2)}`);
console.log(`Total Final: Q${total1.toFixed(2)}\n`);

// ==========================================
// CASO DE PRUEBA 2: Compra de componentes de tecnología
// ==========================================
const carritoTecnologia: number[] = [350.00, 1200.50, 75.00];

console.log("=== SIMULACIÓN DE COMPRA 2: COMPONENTES TECNOLÓGICOS ===");
const subtotal2 = calcularSubtotal(carritoTecnologia);
const iva2 = calcularIva(subtotal2, TASA_IVA_GUATEMALA);
const total2 = calcularTotal(subtotal2, iva2);

console.log(`Precios en carrito: [${carritoTecnologia.join(', ')}]`);
console.log(`Subtotal: Q${subtotal2.toFixed(2)}`);
console.log(`IVA (12%): Q${iva2.toFixed(2)}`);
console.log(`Total Final: Q${total2.toFixed(2)}`);