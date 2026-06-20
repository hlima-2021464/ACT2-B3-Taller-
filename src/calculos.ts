/**
 * Calcula el subtotal sumando una lista de precios o montos base de productos.
 * * @param precios - Un arreglo de números que representa el costo de cada producto.
 * @returns La suma total de todos los precios (subtotal).
 */
export function calcularSubtotal(precios: number[]): number {
    return precios.reduce((total, precio) => total + precio, 0);
}

/**
 * Calcula el valor del impuesto (IVA) a partir de un subtotal y una tasa dada.
 * * @param subtotal - El monto base acumulado de la compra.
 * @param tasaIva - El porcentaje del impuesto en formato decimal (ej. 0.12 para el 12%).
 * @returns El valor total del IVA a pagar.
 */
export function calcularIva(subtotal: number, tasaIva: number): number {
    return subtotal * tasaIva;
}

/**
 * Calcula el total final de la compra sumando el subtotal y el valor del IVA.
 * * @param subtotal - El monto base de la compra.
 * @param iva - El valor del impuesto calculado previamente.
 * @returns El monto total definitivo a cobrar.
 */
export function calcularTotal(subtotal: number, iva: number): number {
    return subtotal + iva;
}