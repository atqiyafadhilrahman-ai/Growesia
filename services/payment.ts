
import { Transaction } from "../types";

/**
 * Mock Payment Gateway API Service
 * Memodelkan perilaku API eksternal dengan latensi dan kemungkinan kegagalan.
 */
export const mockPaymentAPI = async (amount?: number): Promise<Transaction> => {
  // Simulasi latensi jaringan (1.5 - 3 detik)
  const latency = Math.floor(Math.random() * 1500) + 1500;
  await new Promise(resolve => setTimeout(resolve, latency));

  // Simulasi tingkat keberhasilan 85%
  const isSuccess = Math.random() < 0.85;

  const names = ['Andi Saputra', 'Siti Rahma', 'Budi Hartono', 'Dewi Lestari', 'Eko Prasetyo', 'Rina Wijaya'];
  const products = ['Paket Seblak Spesial', 'Kopi Susu Gula Aren', 'Kerupuk Ikan 200g', 'Voucher Member Silver', 'Extra Topping Iga'];
  
  const finalAmount = amount || (Math.floor(Math.random() * 85000) + 15000);
  const randomCustomer = names[Math.floor(Math.random() * names.length)];
  const randomProduct = products[Math.floor(Math.random() * products.length)];

  const transaction: Transaction = {
    id: `TX-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    date: new Date().toISOString(),
    amount: finalAmount,
    customer: randomCustomer,
    product: randomProduct,
    status: isSuccess ? 'Berhasil' : 'Gagal'
  };

  if (!isSuccess) {
    // Meskipun gagal di gateway, kita tetap mengembalikan data transaksi dengan status Gagal
    // untuk dicatat dalam riwayat sistem.
    console.warn("Payment Gateway: Transaction failed at verification stage.");
  }

  return transaction;
};
