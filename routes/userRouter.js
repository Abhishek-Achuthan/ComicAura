const express = require('express');
const router = express.Router();

const userController = require('../controllers/user/userController');
const profileController = require('../controllers/user/profileController');
const cartController = require('../controllers/user/cartController');
const checkoutController = require('../controllers/user/checkoutController');
const orderController = require('../controllers/user/orderController');
const walletController = require('../controllers/user/walletController');
const wishlistController = require('../controllers/user/wishlistController');
const shopController = require('../controllers/user/shopController');
const couponController = require('../controllers/user/couponController');

const userAuth = require('../middleware/userAuth');
const cartMiddleware = require('../middleware/cartMiddleware');

router.use(cartMiddleware);

/* ---------------- Pages ---------------- */

router.get('/', userController.loadHomepage);
router.get('/home', userAuth.isLoggedIn, userController.loadHomepage);
router.get('/about', userController.loadAbout);
router.get('/contact', userController.loadContact);
router.post('/contact', userController.submitContact);
router.get('/faq', userController.loadFaq);
router.get('/shipping', userController.loadShipping);
router.get('/terms', userController.loadTerms);
router.get('/privacy', userController.loadPrivacy);
router.get('/product/:id', userAuth.isLoggedIn, userController.loadProductDetails);
router.get('/shop', userAuth.isLoggedIn, shopController.loadShop);
router.get('/cart', userAuth.isLoggedIn, cartController.loadCart);
router.get('/checkout', userAuth.isLoggedIn, checkoutController.loadCheckout);
router.get('/profile', userAuth.isLoggedIn, profileController.loadProfile);
router.get('/wallet', userAuth.isLoggedIn, profileController.renderWalletPage);
router.get('/wishlist', userAuth.isLoggedIn, wishlistController.getWishlist);
router.get('/orders', userAuth.isLoggedIn, checkoutController.getOrderHistory);
router.get('/orders/:orderId/success', userAuth.isLoggedIn, checkoutController.getOrderSuccess);
router.get('/payment-failed/:orderId', userAuth.isLoggedIn, checkoutController.paymentFailed);

/* ---------------- Authentication ---------------- */

router.get('/signup', userAuth.isLogin, userController.loadSignUp);
router.post('/signup', userAuth.isLogin, userController.signUp);

router.get('/login', userAuth.isLogin, userController.loadLogin);
router.post('/login', userAuth.isLogin, userController.login);

router.get('/verify-otp', userAuth.isLogin, userController.loadOtp);
router.post('/verify-otp', userAuth.isLogin, userController.verifyOtp);
router.post('/resend-otp', userAuth.isLogin, userController.resendOtp);

router.get('/forgot-password', userController.loadForgotPassword);
router.post('/forgot-password', userController.forgotPassword);
router.post('/verify-reset-otp', userController.verifyResetOTP);
router.post('/reset-password', userController.resetPassword);

router.post('/logout', userAuth.isLoggedIn, userController.logout);

/* ---------------- Shop API ---------------- */

router.get('/shop/products', shopController.filterProducts);

/* ---------------- Cart resource ---------------- */

router.post('/cart/items', userAuth.isLoggedIn, cartController.addItem);
router.patch('/cart/items/:productId', userAuth.isLoggedIn, cartController.updateItem);
router.delete('/cart/items/:productId', userAuth.isLoggedIn, cartController.removeItem);

/* ---------------- Coupons applied to cart ---------------- */

router.post('/cart/coupon', userAuth.isLoggedIn, couponController.applyCoupon);
router.delete('/cart/coupon', userAuth.isLoggedIn, couponController.removeCoupon);

/* ---------------- Address resource ---------------- */

router.get('/addresses', userAuth.isLoggedIn, profileController.getAddresses);
router.post('/addresses', userAuth.isLoggedIn, profileController.addAddress);
router.patch('/addresses/:addressId', userAuth.isLoggedIn, profileController.updateAddress);
router.delete('/addresses/:addressId', userAuth.isLoggedIn, profileController.deleteAddress);

/* ---------------- Profile resource ---------------- */

router.put('/profile', userAuth.isLoggedIn, profileController.updateProfile);
router.patch('/profile/password', userAuth.isLoggedIn, profileController.changePassword);
router.post('/profile/email-otp', userAuth.isLoggedIn, profileController.sendEmailChangeOTP);
router.patch('/profile/email', userAuth.isLoggedIn, profileController.changeEmail);

/* ---------------- Orders and payments ---------------- */

router.post('/orders', userAuth.isLoggedIn, checkoutController.placeOrder);
router.get('/orders/data', userAuth.isLoggedIn, profileController.getOrders);
router.get('/orders/:orderId', userAuth.isLoggedIn, profileController.getOrderDetails);
router.get('/orders/:orderId/invoice', userAuth.isLoggedIn, checkoutController.downloadInvoice);
router.post('/orders/:orderId/verify-payment', userAuth.isLoggedIn, checkoutController.verifyRazorpayPayment);
router.post('/orders/:orderId/cancel', userAuth.isLoggedIn, checkoutController.cancelOrder);
router.post('/orders/:orderId/return', userAuth.isLoggedIn, orderController.returnOrder);
router.post('/orders/:orderId/retry-payment', userAuth.isLoggedIn, checkoutController.retryPayment);
router.patch('/orders/:orderId/payment-status', userAuth.isLoggedIn, checkoutController.updatePaymentStatus);

/* ---------------- Wallet resource ---------------- */

router.get('/wallet/details', userAuth.isLoggedIn, walletController.getWalletDetails);
router.post('/wallet/topup', userAuth.isLoggedIn, walletController.addMoney);
router.post('/wallet/topup/initiate', userAuth.isLoggedIn, profileController.initiateWalletAddMoney);
router.post('/wallet/topup/verify', userAuth.isLoggedIn, profileController.verifyWalletPayment);

/* ---------------- Wishlist resource ---------------- */

router.post('/wishlist/:productId', userAuth.isLoggedIn, wishlistController.addItem);
router.delete('/wishlist/:productId', userAuth.isLoggedIn, wishlistController.removeItem);
router.post('/wishlist/:productId/toggle', userAuth.isLoggedIn, wishlistController.toggleWishlist);

module.exports = router;
