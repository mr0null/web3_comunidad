import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({

  title: "Comunidad Web3",

  description: "Información y recursos comunitarios de Web3 y sistemas en general",

  base: '/web3_comunidad/',
  
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' }
    ]}})
