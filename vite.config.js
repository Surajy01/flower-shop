import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        shop: 'shop.html',
        productDetails: 'product-details.html',
        cart: 'cart.html',
        login: 'login.html',
        register: 'register.html',
        account: 'account.html',
        wishlist: 'wishlist.html',
        checkout: 'checkout.html',
      },
    },
  },
})