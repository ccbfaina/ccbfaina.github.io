importScripts(
  "/js/sw/vendor/workbox/workbox-sw.js"
);
/**
 * Gerencia o cache usando Workbox para melhorar o desempenho e a disponibilidade offline.
 * Inicializa o self.CacheManager após a configuração do self.DataManager
 */
self.CacheManager = {
  init: () => {
    if (workbox) {
      workbox.setConfig({ debug: self.DataManager.CONFIG.log });
      workbox.core.skipWaiting();
      workbox.core.clientsClaim();
      self.Client.send("activated", "Service ativado!");
      workbox.precaching.precacheAndRoute([{"revision":"cfff77eb2fb48abada7cd6fc0e904e07","url":"service-worker.js"},{"revision":"46041b0767d24770a77cca3ada6b1311","url":"manifest.webmanifest"},{"revision":"a7c09e4eeaf648072ff45bd10bc06daa","url":"index.html"},{"revision":"fe3fb4ba1af11bd08db69b42559eb245","url":"firebase-messaging-sw.js"},{"revision":"27b89616efd846aa579b3b5734343c8f","url":"favicon.ico"},{"revision":"a7c09e4eeaf648072ff45bd10bc06daa","url":"404.html"},{"revision":"a7c09e4eeaf648072ff45bd10bc06daa","url":"200.html"},{"revision":"ef1cc4bd9c54dcd9f743e0829d4d5592","url":"sugestoes/regional.json"},{"revision":"aa24647b96f02d6d689599e6799034a4","url":"sugestoes/nomes.json"},{"revision":"450c2c75cbef9531a8563ab61b4aa2f8","url":"sobre/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"settings/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"servicos/index.html"},{"revision":"22203dd79381b922a8453fd9003822a8","url":"screenshots/mobile.png"},{"revision":"5dd1ef12b5306cb6eb2a34b21a34ce23","url":"screenshots/desktop.png"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"relatorio/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"records/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"recentes/index.html"},{"revision":"450c2c75cbef9531a8563ab61b4aa2f8","url":"perfil/index.html"},{"revision":"450c2c75cbef9531a8563ab61b4aa2f8","url":"pages/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"navegar/index.html"},{"revision":"450c2c75cbef9531a8563ab61b4aa2f8","url":"login/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"lista/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"lista/edit/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"lista/calendar-print/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"lista/calendar/index.html"},{"revision":"450c2c75cbef9531a8563ab61b4aa2f8","url":"leads/index.html"},{"revision":"f7863cc8fdd5df3fc7c88664e5f22773","url":"js/sw/utils.js"},{"revision":"03aa2fc3692eb28110c26a7a2448f517","url":"js/sw/logger.js"},{"revision":"dbb3e8573b59e2c645501148585fe8bd","url":"js/sw/firebase.js"},{"revision":"2cc32c31d1de207c4268a72a2198311e","url":"js/sw/database.js"},{"revision":"214a77fa9f007dd0d4652ee8e268ad73","url":"js/sw/client-manager.js"},{"revision":"2808538d6ebb922a6fff3e7e8c357541","url":"js/sw/vendor/dexie.js"},{"revision":"c2eba1515364b627c4f3d5eb6a4bee5b","url":"js/sw/vendor/workbox/workbox-sw.js"},{"revision":"d72bef0e706a8b25012dfa8aa1e4dfff","url":"js/sw/vendor/workbox/workbox-strategies.prod.js"},{"revision":"90d3aeeedbf6f25853c480d92bc51839","url":"js/sw/vendor/workbox/workbox-routing.prod.js"},{"revision":"24c50c33b7c66d7152d4ebae0ac8bd31","url":"js/sw/vendor/workbox/workbox-precaching.prod.js"},{"revision":"2c14e6d1a14b7b1db30586e38ff7a7ae","url":"js/sw/vendor/workbox/workbox-navigation-preload.prod.js"},{"revision":"0e7ae639b709c2e7c22abb64c359f85c","url":"js/sw/vendor/workbox/workbox-expiration.prod.js"},{"revision":"7d66f77f1d0ff9348205a245c75cc6e3","url":"js/sw/vendor/workbox/workbox-core.prod.js"},{"revision":"c1164a2c6ee0dbe4099f435a008a7d00","url":"js/sw/vendor/workbox/workbox-cacheable-response.prod.js"},{"revision":"e640131b6725841102014e560e21d647","url":"js/sw/vendor/firebase/firebase-messaging-compat.js"},{"revision":"c9a629d733922bfe5a271fb7442e7d2d","url":"js/sw/vendor/firebase/firebase-app-compat.js"},{"revision":"d78f8eab7b18b38fba494719de4804db","url":"img/logo-ccb-light.png"},{"revision":"e9e4b7922d30b56a6abe7a18d2f8af48","url":"icons/user.png"},{"revision":"1280df887f0e62362507d1d2838eec71","url":"icons/safari-pinned-tab.svg"},{"revision":"cc9cc708e9a0caacd09cd25f25c32ac3","url":"icons/ms-icon-144x144.png"},{"revision":"aab03ed9af399f7d146ff8a9c51ae96d","url":"icons/icon-512x512.png"},{"revision":"fe39b949477ecdc47cbd8eb4b84fb0ea","url":"icons/icon-384x384.png"},{"revision":"afabfd81700092d07d6dd1a472313aaf","url":"icons/icon-256x256.png"},{"revision":"7ce4b17cca36b21129d6575124962c6e","url":"icons/icon-192x192.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/icon-128x128.png"},{"revision":"367f65061b9581fa2846a490a642b1f6","url":"icons/favicon-96x96.png"},{"revision":"e5c43a798628015cc5709a04495734e3","url":"icons/favicon-32x32.png"},{"revision":"46e80c945a6991b54b573905e47c2c4a","url":"icons/favicon-16x16.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/favicon-128x128.png"},{"revision":"121f96f3c9e71537cfb3078a78b4978d","url":"icons/apple-launch-828x1792.png"},{"revision":"495d3004f238f1cb3c8cdf759e95d9d0","url":"icons/apple-launch-750x1334.png"},{"revision":"c092d59e226573b1742f0e3f44014521","url":"icons/apple-launch-2048x2732.png"},{"revision":"5d87d86da198249158de50e52331d7de","url":"icons/apple-launch-1668x2388.png"},{"revision":"e514179c99fd26b7de6e02382cfecda0","url":"icons/apple-launch-1668x2224.png"},{"revision":"7ff54e1750aebaa29beedf5abeeccad5","url":"icons/apple-launch-1620x2160.png"},{"revision":"3cae7d354552572d14cfd53a9393ded5","url":"icons/apple-launch-1536x2048.png"},{"revision":"3051e3ead28e5bd48377b24b6fcecf2c","url":"icons/apple-launch-1290x2796.png"},{"revision":"21128a0bf6a4cfaf634d6ef8b5b142e1","url":"icons/apple-launch-1284x2778.png"},{"revision":"b3bfd03718947f8eeca5fee0467d3a25","url":"icons/apple-launch-1242x2688.png"},{"revision":"8f4e03c150d73b3d937be52937d4aad8","url":"icons/apple-launch-1242x2208.png"},{"revision":"b2a5d799798b2e7f4b06d428069e3b35","url":"icons/apple-launch-1179x2556.png"},{"revision":"92c201082d1000ec01e0af9fa2c1f002","url":"icons/apple-launch-1170x2532.png"},{"revision":"a650246dd488b11d81a130057b740a22","url":"icons/apple-launch-1125x2436.png"},{"revision":"d79610b2ac314df70e3554b1dbc4fcee","url":"icons/apple-launch-1080x2340.png"},{"revision":"cca2ffedcdeae214720aefe89e9fdcbe","url":"icons/apple-icon-180x180.png"},{"revision":"01ffc5e4414a34c50f65e1bf6d7ca7a3","url":"icons/apple-icon-167x167.png"},{"revision":"f7dd465713c1240865bb7b70370406c2","url":"icons/apple-icon-152x152.png"},{"revision":"9867a3422e5addc595886168208cc592","url":"icons/apple-icon-120x120.png"},{"revision":"0411c0e5da61b3b3e590b1715898e5ca","url":"icons/Contents.json"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"hinos/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"forms/view/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"forms/manutencao/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"forms/levantamento_preventiva/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"forms/contato/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"forgot-password/index.html"},{"revision":"450c2c75cbef9531a8563ab61b4aa2f8","url":"eventos/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"evento/index.html"},{"revision":"759239e12546760d0e903f99bf4c40c5","url":"evento/solicitar/index.html"},{"revision":"5cafd7bb752521a507d7c87141a2900f","url":"data/tags.json"},{"revision":"6b714752ddf9accc46258f481d2eb107","url":"data/tags-circulares.json"},{"revision":"0c67f062d6c248fbad406549c816ea19","url":"data/relatorio.json"},{"revision":"416ef7202529463a618e35c6f3d32152","url":"data/ministerio.json"},{"revision":"196008493bb75371cbea968b2332aa9a","url":"data/metadata.json"},{"revision":"d15b4a22b3cb4b091954c2788282c3f1","url":"data/data.json"},{"revision":"450c2c75cbef9531a8563ab61b4aa2f8","url":"agenda/index.html"},{"revision":"6a08cfdf285ee18af51c2ac6793b5666","url":"_nuxt/xPAva-25.js"},{"revision":"e63755708115972acfd3c882b6e9bcd6","url":"_nuxt/view.toBhRDQR.css"},{"revision":"fa86883d621ac256009b0404ec4f66e8","url":"_nuxt/vUq4TfUF.js"},{"revision":"743403653bfcccca453fcb039df24718","url":"_nuxt/useHolidays._FbjFjsv.css"},{"revision":"6774117e9e16c7c63ef71caa1deb941f","url":"_nuxt/sugestoes.worker-CKYHu7_E.js"},{"revision":"9156f2a948e1809a88cbca87d5708993","url":"_nuxt/solicitar.PsSwqUop.css"},{"revision":"740fbad8247ee51d5542cc33a1a675c8","url":"_nuxt/sobre.CTp3FTow.css"},{"revision":"1241bb1feb900287ccb14310328a22c3","url":"_nuxt/settings.BXvx61R5.css"},{"revision":"a784c03c378790004948dbf2002e5f91","url":"_nuxt/servicos.DXKw4MpX.css"},{"revision":"ced934964a92d837799d44e51ef0d1d1","url":"_nuxt/relatorio.7Jo9KL7s.css"},{"revision":"e0f0fcc3312488d67827911f167ee879","url":"_nuxt/records.ChBP0RMG.css"},{"revision":"cd1f65b7d6f91f285f0e26c102f2cc75","url":"_nuxt/recentes.DaK8ctL5.css"},{"revision":"4fb95e71e24b52cf1ae7ad166c4020a5","url":"_nuxt/perfil.C1TwmE74.css"},{"revision":"07d9170beba62148969cbf6a4e5b80f3","url":"_nuxt/pages.CDnOtWV0.css"},{"revision":"97b7aa02d71cc6c541504ea10e1fee7f","url":"_nuxt/pages.3nj7Z6-3.css"},{"revision":"a86f547890ba57b50319267b1e1ad695","url":"_nuxt/ny_ufJJG.js"},{"revision":"40c2a0c90612ca71f55611a290899a6b","url":"_nuxt/noscroll.DrWb4tOw.css"},{"revision":"aa61533f2a29387ba2341e2cba4b3ae4","url":"_nuxt/navegar.CcnZmLym.css"},{"revision":"38b7f0b38a102e1b524086132952642c","url":"_nuxt/menu.B8Zv1MPp.css"},{"revision":"59154c4971da99157c72bc6bee67f55e","url":"_nuxt/manutencao.DIm-6Bk8.css"},{"revision":"1fc72e7ddbdc77a1a8624e6564ca2c39","url":"_nuxt/login.DA28MLwc.css"},{"revision":"dd63455bdd339503260917876ec47f97","url":"_nuxt/lista.Dt-AaVv_.css"},{"revision":"2996e58afd2099d18d1e0a222ca605a1","url":"_nuxt/levantamento_preventiva.D-3OeP-V.css"},{"revision":"3cac10f0f8155d0af3dc66162c4569c8","url":"_nuxt/leads.DP3_A8en.css"},{"revision":"70b1c8b576c234d52bdf3955a6c6296d","url":"_nuxt/landscape.BFEAchZd.css"},{"revision":"026e0d7acf2202a5c7f8513a3e690acc","url":"_nuxt/hinos.C01wgp59.css"},{"revision":"e1d580bc8c87679d55b0a1561835430f","url":"_nuxt/form.D8ztOVBm.css"},{"revision":"f5dadf1831c6c13c1ed5a6d0d6130ea7","url":"_nuxt/forgot-password.yKKeIOCk.css"},{"revision":"7b5da24e873d6041e0e041344d666e04","url":"_nuxt/f2YV-Se-.js"},{"revision":"70a4a317a8b6dc6838f45970f408e899","url":"_nuxt/eventos._9-_PhVG.css"},{"revision":"dc50c8c849d6e5fbc035a88d4cf648fb","url":"_nuxt/evento.DTYwDAF5.css"},{"revision":"27db652686bbd2c7cec769d595d20eb0","url":"_nuxt/entry.7OCxrzsM.css"},{"revision":"44ecf398c8451f4823357944ac745851","url":"_nuxt/default.BllfGIqY.css"},{"revision":"21020c6731230f49ddff814c56363f03","url":"_nuxt/contato.B1VRy11C.css"},{"revision":"be68a8afc953d570ca900b2bef05db73","url":"_nuxt/clear.Cj1UNC5S.css"},{"revision":"d2be4d113dac807cd04500c7b290af39","url":"_nuxt/calendar.5sE1hdYd.css"},{"revision":"325e12c62a5a4595aff4809fe00518ae","url":"_nuxt/calendar-print.Bm9BqBkm.css"},{"revision":"a23290058c789b908cd29e28493a2627","url":"_nuxt/ampla.BdiKVozZ.css"},{"revision":"aaf83e03eba19fa468d28585ca0000a0","url":"_nuxt/agenda.CduTZFRL.css"},{"revision":"72e60435a89d7c3d5b87d91d81927d6e","url":"_nuxt/_id_.gbDZG_pL.css"},{"revision":"187b2225592bb7c2d27082bdf3767305","url":"_nuxt/_id_.Zb13Lnmn.css"},{"revision":"357418b6768de1e35f5536973723c2bd","url":"_nuxt/Yn4cKsgU.js"},{"revision":"9cee5bbec468c896e1ddc4070c5ee2c6","url":"_nuxt/OnZxWyTr.js"},{"revision":"d48635a6a547ed25f70ddb6b7378a263","url":"_nuxt/MFYjF9La.js"},{"revision":"265ed4d21f21ef41c522dbb746881052","url":"_nuxt/LoadingSpinner.B8lNEaQd.css"},{"revision":"7632fe5d7605defeb6b85856ea86916a","url":"_nuxt/Dwb6q0_p.js"},{"revision":"f3d950d91dcb8a44c9acd0fead25de94","url":"_nuxt/DtLtKo5y.js"},{"revision":"807daeac6a61c17c688bbe85a29fa5e8","url":"_nuxt/DsRhyHtO.js"},{"revision":"c29b1754958840e4945cbd9f0010ba67","url":"_nuxt/DoelzEuO.js"},{"revision":"dd112d5b932dcbc9581d36c96ddd3f10","url":"_nuxt/Dm_Lb1bg.js"},{"revision":"6e2baf709fd5436745f1b39c07bc6754","url":"_nuxt/Dlq4tOQN.js"},{"revision":"3980cc6ff3daef2063ad619074c8e83f","url":"_nuxt/Dlc5psCV.js"},{"revision":"62643207bae720c1450eceb30627a389","url":"_nuxt/DfDZL_2n.js"},{"revision":"bd2c7c16354eb1fb1460bb03437039d3","url":"_nuxt/DZleCwDA.js"},{"revision":"3e66e0bc80012d9263b093461c3a3c9f","url":"_nuxt/DZkSOB4u.js"},{"revision":"0671e66cff972732196885926143a16b","url":"_nuxt/DVnpBxsC.js"},{"revision":"8852949b793aa8d901cac4d1fbe89621","url":"_nuxt/DVC0FwJM.js"},{"revision":"2c2427d6fe592ef940e575ace59d4898","url":"_nuxt/DTImeBcp.js"},{"revision":"b87aee2866298e3f6ddf735c4c6e67f6","url":"_nuxt/DJF6-ZlZ.js"},{"revision":"79c4df46d6acefef00414ae7134947a4","url":"_nuxt/D7JmuHqQ.js"},{"revision":"6e0098aca43b9d7c89cbe8fd3ee40c13","url":"_nuxt/D0Dr7phT.js"},{"revision":"874b6aad188e79a5859a3d3b914b0659","url":"_nuxt/Cx6VxQKr.js"},{"revision":"89465f5ec68c45ad7921706593ce9410","url":"_nuxt/CuaQHrRp.js"},{"revision":"ab34d04575e9d6eae9da1a19f3f22c97","url":"_nuxt/Cmc5d2xG.js"},{"revision":"d75b2db804f3d1c669e90329abbaff69","url":"_nuxt/CmCr2JtW.js"},{"revision":"0f5562bc6d7b3a7bc7a323c9ec7c4a3d","url":"_nuxt/CbuO7f6f.js"},{"revision":"b1ad44a593700d9bc92f2134dca7dac5","url":"_nuxt/CSxXI6SQ.js"},{"revision":"0d4962ee04a371d9c3e1a419418a7c5a","url":"_nuxt/CDaLKNzX.js"},{"revision":"96303789a39aa35b57dc503c1159d361","url":"_nuxt/C9D5BDpF.js"},{"revision":"5667f7e06bf7a99391927c19b4b73517","url":"_nuxt/BzTlmika.js"},{"revision":"597c2431ff55283bdb461afe98b3dda8","url":"_nuxt/ByAUUEYH.js"},{"revision":"f2a1e21f133a75dbdc35064b3f8a58f3","url":"_nuxt/BwasVoqn.js"},{"revision":"461a20f4aea51468d57117b7c39d631a","url":"_nuxt/BrzKuHWf.js"},{"revision":"1b15f81a4d22b210b69c4a57ed497bf6","url":"_nuxt/BrLu-xyS.js"},{"revision":"71c9e050aeb3c9e3a3b137db47a9b940","url":"_nuxt/Bp-FZLov.js"},{"revision":"cf1c2cd9a92ca5e1e13e30840d83d068","url":"_nuxt/BldsELJI.js"},{"revision":"e7b264e7c1fa6ffa9ec04fb60a952724","url":"_nuxt/BhP4Ailz.js"},{"revision":"9cbfbd0ef3958d9add0a12d8d1ef50a8","url":"_nuxt/BcRp2SNW.js"},{"revision":"111bd05a266f8bb408258e2f57723863","url":"_nuxt/BZLMhnkd.js"},{"revision":"86a71571974acaaea3afa59418013257","url":"_nuxt/BY6ZUxE7.js"},{"revision":"507240bff60fce3e9041a21628fd8584","url":"_nuxt/BY4N6Q9M.js"},{"revision":"8745e7e4c34d0e40763c262f6c12f65e","url":"_nuxt/BURIDB8b.js"},{"revision":"d1cdf159513641196ac1471f64abad34","url":"_nuxt/BKzfwJNO.js"},{"revision":"55438aca7fa09feebebb0c79b66d2c01","url":"_nuxt/BBr4HxzJ.js"},{"revision":"8d0c21d497f9e6267713d04e504beac4","url":"_nuxt/9o4tFwXW.js"},{"revision":"a7227053067d373a3365853e73649ebb","url":"_nuxt/82qBEG_0.js"},{"revision":"88e7652850f2bd5df16d9693524309e5","url":"_nuxt/1BoWYPue.js"},{"revision":"77e6b968050b49e5df5b3efa6389ec4a","url":"_nuxt/builds/latest.json"},{"revision":"fdb84b2e1c195858ac24e3cb51fb592d","url":"_nuxt/builds/meta/8e6bad3e-6af0-4fa0-b914-b06d9d902954.json"},{"revision":"450c2c75cbef9531a8563ab61b4aa2f8","url":"500/index.html"},{"revision":"5d1170f852b99f8bfcad86ec1eb3368b","url":"404/index.html"},{"revision":"5d1170f852b99f8bfcad86ec1eb3368b","url":"200/index.html"}] || []);
      self.CacheManager._addRoutes();
      self.CacheManager._enableNavigationPreload();
      self.Client.send("init", "Service inicializado!");
    } else {
      console.warn("Workbox não pôde ser carregado.");
    }
  },

  _addRoutes: () => {
    // Navegação (HTML) otimizada para Preload
    const navegacao = new workbox.strategies.NetworkFirst({
        cacheName: "html-navigation-cache",
        plugins: [
          (() => {
            if (
              workbox.navigationPreload &&
              typeof workbox.navigationPreload.NavigationPreloadPlugin ===
                "function"
            ) {
              return new workbox.navigationPreload.NavigationPreloadPlugin();
            } else {
              self.Logger.log(
                "workbox.navigationPreload.NavigationPreloadPlugin not found or not a constructor. Skipping NavigationPreloadPlugin."
              );
              return null;
            }
          })(),

          new workbox.cacheableResponse.CacheableResponsePlugin({
            statuses: [200],
          }),

          // Opcional: Configurar um fallback de página offline, se necessário.
        ].filter(Boolean), // Filter out any null plugins if the conditional failed
    });
    // Offline: as telas do app (SPA, com ou sem query string) caem na casca index.html;
    // o roteador do Vue monta a tela certa a partir da URL.
    workbox.routing.registerRoute(
      ({ request }) => request.mode === "navigate",
      async (opcoes) => {
        try {
          return await navegacao.handle(opcoes);
        } catch (erro) {
          // A chave do pré-cache leva a revisão (?__WB_REVISION__=...): usa o mapeamento do Workbox.
          const chave = workbox.precaching.getCacheKeyForURL("/index.html");
          const casca = chave && (await caches.match(chave));
          if (casca) return casca;
          throw erro;
        }
      }
    );
    // 2. Cache de runtime para dados dinâmicos de faina.ccbgo.org.br/data/
    // Esta estratégia tenta a rede primeiro, depois retorna para o cache.
    // Ela ignora o parâmetro de consulta 'v' para fins de cache, evitando múltiplas entradas.
    workbox.routing.registerRoute(
      ({ url }) =>
        url.pathname.startsWith("/data/"),
      new workbox.strategies.NetworkFirst({
        cacheName: "app-data-cache",
        plugins: [
          new workbox.expiration.ExpirationPlugin({
            maxEntries: 50, // Armazena em cache até 50 arquivos de dados
            maxAgeSeconds: 30 * 24 * 60 * 60, // Mantém os dados por 30 dias
          }),
          new workbox.cacheableResponse.CacheableResponsePlugin({
            statuses: [0, 200], // Armazena em cache respostas bem-sucedidas e opacas
          }),
        ],
        // Ignora o parâmetro de consulta 'v' ao corresponder solicitações a entradas de cache.
        // Isso garante que 'data.json?v=123' e 'data.json?v=456' sejam tratados como o mesmo recurso no cache.
        matchOptions: {
          ignoreSearch: true,
        },
      })
    );

    // 3. Cache de runtime para outros assets estáticos (ex: imagens, fontes, scripts e estilos não precacheados)
    // Esta estratégia serve do cache primeiro, enquanto revalida em segundo plano.
    // É ideal para assets que não mudam com frequência, mas não fazem parte do manifesto de precache.
    workbox.routing.registerRoute(
      ({ request }) =>
        request.destination === "image" ||
        request.destination === "font" ||
        request.destination === "script" ||
        request.destination === "style" ||
        request.destination === "manifest",
      new workbox.strategies.StaleWhileRevalidate({
        cacheName: "static-assets-cache",
        plugins: [
          new workbox.expiration.ExpirationPlugin({
            maxEntries: 200,
            maxAgeSeconds: 30 * 24 * 60 * 60, // 30 Dias
          }),
        ],
      })
    );

    // Cache para imagens do Google User Content
    workbox.routing.registerRoute(
      ({ url }) => url.hostname === "lh3.googleusercontent.com",
      new workbox.strategies.CacheFirst({
        cacheName: "googleusercontent-images",
        plugins: [
          new workbox.expiration.ExpirationPlugin({
            maxEntries: 200,
            maxAgeSeconds: 30 * 24 * 60 * 60,
          }),
          new workbox.cacheableResponse.CacheableResponsePlugin({
            statuses: [0, 200],
          }),
        ],
      })
    );

    // Estratégia NetworkOnly para Google Tag Manager com tratamento de erro
    workbox.routing.registerRoute(
      /^https:\/\/www\.googletagmanager\.com\//,
      new workbox.strategies.NetworkOnly({
        plugins: [
          {
            handlerDidError: async ({ request }) => {
              console.warn(
                `[Workbox] Falha ao buscar script GTM: ${request.url}. Retornando resposta vazia para evitar erro no console.`
              );
              // Retorna uma resposta vazia e bem-sucedida para evitar o erro 'no-response'
              return new Response("", { status: 200, statusText: "OK" });
            },
          },
        ],
      })
    );
  },

  _enableNavigationPreload: () => {
    // Opcional: Habilitar precarregamento de navegação para requisições de navegação mais rápidas.
    if (self.registration && self.registration.navigationPreload) {
      try {
        workbox.navigationPreload.enable();
      } catch (error) {
        self.Logger.handleError("Erro ao habilitar Navigation Preload", error);
      }
    } else {
      self.Logger.log(
        "Navigation Preload não suportado ou não disponível neste navegador."
      );
    }
  },
};
