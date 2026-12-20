import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'
import path from 'path'
import pkg from './package.json' with { type: 'json' }
import releaseNotes from './public/release-notes.json' with { type: 'json' }

// Heavy libraries that are only needed when the user generates a PDF.
// They are downloaded on first use instead of when the app is installed.
const ON_DEMAND_PACKAGES = /node_modules\/(@react-pdf|pdfkit|fontkit|jspdf|jspdf-autotable|html2canvas|dompurify|canvg)\//

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const isProduction = mode === 'production'

  // Netlify exposes the deployed commit as COMMIT_REF; local builds show "dev".
  const commit = (process.env.COMMIT_REF ?? 'dev').slice(0, 7)

  return {
    define: {
      __APP_VERSION__: JSON.stringify(`v${pkg.version} · ${commit}`),
      // Latest release note this bundle ships with; newer ones are announced in the update notice.
      __RELEASE_NOTES_ID__: JSON.stringify(Math.max(0, ...releaseNotes.map((note) => note.id))),
    },
    build: {
      // Configuración optimizada para producción
      rolldownOptions: {
        output: {
          // Vite handles code splitting automatically
          entryFileNames: 'js/[name]-[hash].js',
          // PDF libraries go to their own folder so the service worker can skip
          // them at install time (see globIgnores below)
          chunkFileNames: (chunk) =>
            chunk.moduleIds.some((id) => ON_DEMAND_PACKAGES.test(id))
              ? 'js/on-demand/[name]-[hash].js'
              : 'js/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]'
        }
      },
      // Configuración de compatibilidad
      target: 'es2015',
      // Usar terser para mejor minificación y compatibilidad
      minify: isProduction ? 'terser' : 'oxc',
      terserOptions: isProduction ? {
        compress: {
          // Quitar el ruido de depuración en producción; console.warn y
          // console.error se mantienen para poder diagnosticar fallos reales
          drop_console: false,
          drop_debugger: true,
          pure_funcs: ['console.log', 'console.debug', 'console.info']
        },
        format: {
          comments: false
        }
      } : undefined,
      // Prevenir warnings de chunks grandes
      chunkSizeWarningLimit: 1000,
      // Generar sourcemaps para debug en producción
      sourcemap: true
    },
    
    plugins: [
      react(),
      
      VitePWA({
        registerType: 'prompt',
        injectRegister: false,
        devOptions: {
          enabled: true,
          type: 'module'
        },
        includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'masked-icon.svg'],
        // Install icons are not precached: the browser fetches the size it needs
        includeManifestIcons: false,
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,jpeg,gif,webp,woff,woff2}'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024, // 5MB
          // Not precached: PDF libraries are fetched on first use and then kept by the
          // runtime rule below; install icons are requested by the browser itself
          // when needed (the in-app logo, icons/original-logo.png, stays precached)
          globIgnores: [
            '**/js/on-demand/**',
            '**/icons/*icon-*.png',
            '**/icons/apple-touch-icon*.png',
            'icon-*.png',
          ],
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api/, /^\/graphql/],
          runtimeCaching: [
            // Google Fonts CSS
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200]
                }
              }
            },
            // Google Fonts Files
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365 // 1 year
                },
                cacheableResponse: {
                  statuses: [0, 200]
                }
              }
            },
            // GraphQL API - Network only strategy
            // Apollo Client uses POST for all operations (queries + mutations)
            // Using NetworkOnly to prevent authentication and mutation caching issues
            // Future improvement: Implement smart caching that inspects operation type
            {
              urlPattern: /\/graphql/,
              handler: 'NetworkOnly'
            },
            // On-demand chunks (PDF libraries): file names are content-hashed, so a
            // cached copy never goes stale
            {
              urlPattern: /\/js\/on-demand\/.*\.js$/,
              handler: 'CacheFirst',
              options: {
                cacheName: 'on-demand-chunks',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
                },
                cacheableResponse: {
                  statuses: [200]
                }
              }
            },
            // Images - Cache first for performance
            {
              urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp|ico)$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'images-cache',
                expiration: {
                  maxEntries: 60,
                  maxAgeSeconds: 60 * 60 * 24 * 30 // 30 days
                },
                cacheableResponse: {
                  statuses: [0, 200]
                }
              }
            }
          ]
        },
        manifest: {
          name: 'Mutua ASAM - Solidaridad y Apoyo',
          short_name: 'Mutua ASAM',
          description: 'Asociación para la repatriación de socios fallecidos',
          start_url: '/dashboard',
          display: 'standalone',
          orientation: 'portrait',
          theme_color: '#1976d2',
          background_color: '#ffffff',
          scope: '/',
          lang: 'es-ES',
          dir: 'ltr',
          categories: ['finance', 'utilities'],
          icons: [
            {
              src: '/icons/icon-72x72.png',
              sizes: '72x72',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-96x96.png',
              sizes: '96x96',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-128x128.png',
              sizes: '128x128',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-144x144.png',
              sizes: '144x144',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-152x152.png',
              sizes: '152x152',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-384x384.png',
              sizes: '384x384',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any'
            },
            {
              src: '/icons/maskable-icon-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'maskable'
            },
            {
              src: '/icons/maskable-icon-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable'
            }
          ],
          screenshots: [
            {
              src: '/screenshots/dashboard.png',
              sizes: '1280x720',
              type: 'image/png',
              label: 'Panel principal de ASAM'
            },
            {
              src: '/screenshots/members.png',
              sizes: '1280x720',
              type: 'image/png',
              label: 'Gestión de miembros'
            }
          ],
          shortcuts: [
            {
              name: 'Nuevo Pago',
              short_name: 'Pago',
              description: 'Registrar un nuevo pago',
              url: '/payments/new',
              icons: [
                {
                  src: '/icons/payment-96x96.png',
                  sizes: '96x96',
                  type: 'image/png'
                }
              ]
            },
            {
              name: 'Nuevo Miembro',
              short_name: 'Miembro',
              description: 'Registrar un nuevo miembro',
              url: '/members/new',
              icons: [
                {
                  src: '/icons/member-96x96.png',
                  sizes: '96x96',
                  type: 'image/png'
                }
              ]
            }
          ]
        }
      })
    ],
    
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, './src'),
        '@components': path.resolve(import.meta.dirname, './src/components'),
        '@features': path.resolve(import.meta.dirname, './src/features'),
        '@hooks': path.resolve(import.meta.dirname, './src/hooks'),
        '@utils': path.resolve(import.meta.dirname, './src/utils'),
        '@lib': path.resolve(import.meta.dirname, './src/lib'),
        '@graphql': path.resolve(import.meta.dirname, './src/graphql'),
        '@pages': path.resolve(import.meta.dirname, './src/pages'),
        '@types': path.resolve(import.meta.dirname, './src/types'),
        '@stores': path.resolve(import.meta.dirname, './src/stores')
      }
    },
    
    server: {
      port: 5173,
      proxy: {
        '/graphql': {
          target: env.VITE_GRAPHQL_URI || 'http://localhost:8080',
          changeOrigin: true,
          secure: false
        }
      }
    },
    
    // Optimización de dependencias
    optimizeDeps: {
      include: [
        'react',
        'react-dom',
        '@mui/material',
        '@mui/icons-material',
        '@emotion/react',
        '@emotion/styled',
        '@apollo/client',
        'graphql'
      ],
      exclude: ['@vite/client', '@vite/env']
    }
  }
})
