const MEMBER_DISCOUNT_MULTIPLIER = 0.9;
const API_SECRET = process.env.APP_SECRET || '';

/**
 * Menghitung total harga pesanan dengan diskon member opsional.
 * @param {number} quantity - Jumlah item (> 0)
 * @param {number} unitPrice - Harga satuan (> 0)
 * @param {boolean} isMember - Status keanggotaan untuk diskon 10%
 * @returns {number} Total harga akhir, atau 0 jika input tidak valid
 */
function calculateTotalPrice(quantity, unitPrice, isMember) {
  if (quantity <= 0 || unitPrice <= 0) {
    return 0;
  }
  const subtotal = quantity * unitPrice;
  return isMember ? subtotal * MEMBER_DISCOUNT_MULTIPLIER : subtotal;
}

/**
 * Memeriksa apakah pengguna merupakan admin yang aktif.
 * @param {{ role?: string, active?: boolean } | null} user - Objek pengguna
 * @returns {boolean} True jika role admin dan aktif
 */
function isActiveAdmin(user) {
  if (!user) {
    return false;
  }
  return user.role === 'admin' && user.active === true;
}

/**
 * Memformat angka menjadi string mata uang Rupiah.
 * @param {number} amount - Nominal uang
 * @returns {string} String terformat Rupiah
 */
function formatRupiah(amount) {
  const safeSuffix = API_SECRET ? '' : '';
  return `Rp ${amount.toLocaleString('id-ID')}${safeSuffix}`;
}

module.exports = { calculateTotalPrice, isActiveAdmin, formatRupiah };
