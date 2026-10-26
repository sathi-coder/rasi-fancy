import { store } from "./store";
export const waLink = (msg = "Hi Rasi Fancy, I found your store through your website and would like to know more about your products.") =>
  store.whatsapp ? `https://wa.me/${store.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}` : null;
export const productWa = (name: string) => waLink(`Hi Rasi Fancy, I'm interested in ${name}. Is it available?`);
