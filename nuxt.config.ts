import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  build: {
    transpile: ['gsap'],
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
  modules: [
    '@nuxt/content',
    '@nuxt/eslint',
    '@nuxt/fonts',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    'lenis/nuxt',
    '@nuxtjs/sitemap',
  ],
  components: [
    {
      path: '~/components',
      extensions: ['.vue'],
      pathPrefix: false,
      global: true
    }
  ],
  site: {
    url: 'https://4bin.vercel.app',
    name: '4BIN',
  },
  sitemap: {
    urls: [
      '/',
      '/works',
      '/resume',
      '/contact',
      '/insights',
      '/works/btscanner',
      '/works/znode',
      '/works/apkcook',
      '/works/allqr',
      '/works/portfolio',
      '/works/about',
    ],
  },
  content: {
    renderer: {
      anchorLinks: { h2: false, h3: false, h4: false }
    }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'en'
      },
      title: '4bin - Abin Binoy | Full Stack Developer (BROHUHA)',
      meta: [
        {
          name: 'description',
          content: 'Official developer portfolio of 4bin (Abin Binoy / BROHUHA) - Full-Stack Developer specializing in Vue, Nuxt, Python, Android dynamic instrumentation, and AI applications.',
        },
        {
          name: 'keywords',
          content: '4bin, 4bin binoy, abin binoy, brohuha, abin binoy portfolio, 4bin developer, abin, brohuha github, apkcook, allqr, btscanner',
        },
        {
          name: 'author',
          content: 'Abin Binoy (4bin / BROHUHA)',
        },
        {
          name: 'google-site-verification',
          content: 'googlec6bcbea9d1c6f3b9',
        },
        {
          name: 'robots',
          content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
        },
        {
          name: 'application-name',
          content: '4BIN',
        },
        {
          property: 'og:site_name',
          content: '4BIN',
        },
        {
          property: 'og:title',
          content: '4bin - Abin Binoy | Full Stack Developer (BROHUHA)',
        },
        {
          property: 'og:description',
          content: 'Official developer portfolio of 4bin (Abin Binoy / BROHUHA) - Full-Stack Developer specializing in Vue, Nuxt, Python, Android dynamic instrumentation, and AI applications.',
        },
        {
          property: 'og:image',
          content: 'https://4bin.vercel.app/images/og-cover.jpg',
        },
        {
          property: 'og:image:secure_url',
          content: 'https://4bin.vercel.app/images/og-cover.jpg',
        },
        {
          property: 'og:image:type',
          content: 'image/jpeg',
        },
        {
          property: 'og:image:alt',
          content: '4bin - Abin Binoy (BROHUHA) Portfolio Cover',
        },
        {
          property: 'og:image:width',
          content: '1024',
        },
        {
          property: 'og:image:height',
          content: '578',
        },
        {
          property: 'og:url',
          content: 'https://4bin.vercel.app',
        },
        {
          property: 'og:type',
          content: 'website',
        },
        {
          name: 'twitter:card',
          content: 'summary_large_image',
        },
        {
          name: 'twitter:title',
          content: '4bin - Abin Binoy | Full Stack Developer (BROHUHA)',
        },
        {
          name: 'twitter:description',
          content: 'Official developer portfolio of 4bin (Abin Binoy / BROHUHA) - Full-Stack Developer.',
        },
        {
          name: 'twitter:image',
          content: 'https://4bin.vercel.app/images/og-cover.jpg',
        },
        {
          name: 'twitter:image:alt',
          content: '4bin - Abin Binoy (BROHUHA) Portfolio Cover',
        },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'apple-mobile-web-app-title', content: '4BIN' },
        { name: 'thumbnail', content: 'https://4bin.vercel.app/images/band/lookdown.png' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'shortcut icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/svg+xml', media: '(prefers-color-scheme: light)', href: '/favicons/favicon-light-mode.svg' },
        { rel: 'icon', type: 'image/svg+xml', media: '(prefers-color-scheme: dark)', href: '/favicons/favicon-dark-mode.svg' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicons/favicon-96x96.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/favicons/apple-touch-icon.png' },
        { rel: 'manifest', href: '/favicons/site.webmanifest' },
      ],
      script: [
        {
          type: 'application/ld+json',
          children: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'WebSite',
                '@id': 'https://4bin.vercel.app/#website',
                'url': 'https://4bin.vercel.app',
                'name': '4BIN',
                'alternateName': ['Abin Binoy', '4bin', 'BROHUHA'],
                'description': 'Official developer portfolio of Abin Binoy (4BIN / BROHUHA)',
                'publisher': {
                  '@id': 'https://4bin.vercel.app/#person'
                }
              },
              {
                '@type': 'WebPage',
                '@id': 'https://4bin.vercel.app/#webpage',
                'url': 'https://4bin.vercel.app',
                'isPartOf': {
                  '@id': 'https://4bin.vercel.app/#website'
                },
                'about': {
                  '@id': 'https://4bin.vercel.app/#person'
                },
                'thumbnailUrl': 'https://4bin.vercel.app/images/band/lookdown.png',
                'primaryImageOfPage': {
                  '@type': 'ImageObject',
                  'url': 'https://4bin.vercel.app/images/band/lookdown.png'
                }
              },
              {
                '@type': 'Person',
                '@id': 'https://4bin.vercel.app/#person',
                'name': 'Abin Binoy',
                'alternateName': ['4bin', '4bin binoy', 'BROHUHA', 'abinbinoy'],
                'url': 'https://4bin.vercel.app',
                'image': 'https://4bin.vercel.app/images/band/lookdown.png',
                'jobTitle': 'Full-Stack Developer',
                'sameAs': [
                  'https://github.com/BROHUHA',
                  'https://www.linkedin.com/in/abinn-binoyy/',
                  'https://4bin.vercel.app'
                ],
                'knowsAbout': [
                  'Full-Stack Web Development',
                  'Vue.js & Nuxt',
                  'Python & Machine Learning',
                  'Android Security & Reverse Engineering',
                  'Cloud Architecture'
                ]
              },
              {
                '@type': 'ItemList',
                '@id': 'https://4bin.vercel.app/#navigation',
                'itemListElement': [
                  {
                    '@type': 'SiteNavigationElement',
                    'position': 1,
                    'name': '4bin Works',
                    'description': 'Featured engineering projects including BT-Scanner, Znode Music, APKCook, AllQR, Portfolio, and About.',
                    'url': 'https://4bin.vercel.app/works'
                  },
                  {
                    '@type': 'SiteNavigationElement',
                    'position': 2,
                    'name': '4bin Resume',
                    'description': 'Professional resume, technical skills, education, and cloud architecture experience of Abin Binoy.',
                    'url': 'https://4bin.vercel.app/resume'
                  },
                  {
                    '@type': 'SiteNavigationElement',
                    'position': 3,
                    'name': '4bin Contact',
                    'description': 'Direct contact and collaboration inquiries for Abin Binoy (4bin / BROHUHA).',
                    'url': 'https://4bin.vercel.app/contact'
                  },
                  {
                    '@type': 'SiteNavigationElement',
                    'position': 4,
                    'name': '4bin Insights',
                    'description': 'Technical articles, notes, and system insights by Abin Binoy.',
                    'url': 'https://4bin.vercel.app/insights'
                  }
                ]
              }
            ]
          })
        }
      ]
    }
  },
  fonts: {
    defaults: {
      weights: [100, 200, 300, 400, 500, 600, 700, 800, 900],
    },
    google: {
      families: {
        'Poppins': [600, 700, 800, 900],
      },
      display: 'swap'
    },
  },
  runtimeConfig: {
    web3formsAccessKey: process.env.WEB3FORMS_ACCESS_KEY || '358a7427-79e7-4aaa-80ab-98be68b368f1',
    public: {
      appUrl: process.env.APP_URL || 'https://4bin.vercel.app',
      web3formsAccessKey: process.env.WEB3FORMS_ACCESS_KEY || '358a7427-79e7-4aaa-80ab-98be68b368f1',
      emailjs: {
        serviceId: process.env.EMAILJS_SERVICE_ID || '',
        templateId: process.env.EMAILJS_TEMPLATE_ID || '',
        publicKey: process.env.EMAILJS_PUBLIC_KEY || '',
      }
    }
  }
})
