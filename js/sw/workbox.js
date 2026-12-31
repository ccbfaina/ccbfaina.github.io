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
      workbox.precaching.precacheAndRoute([{"revision":"cfff77eb2fb48abada7cd6fc0e904e07","url":"service-worker.js"},{"revision":"46041b0767d24770a77cca3ada6b1311","url":"manifest.webmanifest"},{"revision":"ea2b07ce2ca3435f0e8f7264038e50f8","url":"index.html"},{"revision":"fe3fb4ba1af11bd08db69b42559eb245","url":"firebase-messaging-sw.js"},{"revision":"27b89616efd846aa579b3b5734343c8f","url":"favicon.ico"},{"revision":"ea2b07ce2ca3435f0e8f7264038e50f8","url":"404.html"},{"revision":"ea2b07ce2ca3435f0e8f7264038e50f8","url":"200.html"},{"revision":"ef1cc4bd9c54dcd9f743e0829d4d5592","url":"sugestoes/regional.json"},{"revision":"aa24647b96f02d6d689599e6799034a4","url":"sugestoes/nomes.json"},{"revision":"88929e6c8f38278891bdc84e0a1bafb8","url":"sobre/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"settings/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"servicos/index.html"},{"revision":"22203dd79381b922a8453fd9003822a8","url":"screenshots/mobile.png"},{"revision":"5dd1ef12b5306cb6eb2a34b21a34ce23","url":"screenshots/desktop.png"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"santa-ceia/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"relatorio/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"records/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"recentes/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"perfil/index.html"},{"revision":"88929e6c8f38278891bdc84e0a1bafb8","url":"pages/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"navegar/index.html"},{"revision":"88929e6c8f38278891bdc84e0a1bafb8","url":"login/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"lista/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"lista/edit/index.html"},{"revision":"ea2b07ce2ca3435f0e8f7264038e50f8","url":"lista/calendar-print/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"lista/calendar/index.html"},{"revision":"88929e6c8f38278891bdc84e0a1bafb8","url":"leads/index.html"},{"revision":"f7863cc8fdd5df3fc7c88664e5f22773","url":"js/sw/utils.js"},{"revision":"03aa2fc3692eb28110c26a7a2448f517","url":"js/sw/logger.js"},{"revision":"dbb3e8573b59e2c645501148585fe8bd","url":"js/sw/firebase.js"},{"revision":"2cc32c31d1de207c4268a72a2198311e","url":"js/sw/database.js"},{"revision":"214a77fa9f007dd0d4652ee8e268ad73","url":"js/sw/client-manager.js"},{"revision":"2808538d6ebb922a6fff3e7e8c357541","url":"js/sw/vendor/dexie.js"},{"revision":"c2eba1515364b627c4f3d5eb6a4bee5b","url":"js/sw/vendor/workbox/workbox-sw.js"},{"revision":"d72bef0e706a8b25012dfa8aa1e4dfff","url":"js/sw/vendor/workbox/workbox-strategies.prod.js"},{"revision":"90d3aeeedbf6f25853c480d92bc51839","url":"js/sw/vendor/workbox/workbox-routing.prod.js"},{"revision":"24c50c33b7c66d7152d4ebae0ac8bd31","url":"js/sw/vendor/workbox/workbox-precaching.prod.js"},{"revision":"2c14e6d1a14b7b1db30586e38ff7a7ae","url":"js/sw/vendor/workbox/workbox-navigation-preload.prod.js"},{"revision":"0e7ae639b709c2e7c22abb64c359f85c","url":"js/sw/vendor/workbox/workbox-expiration.prod.js"},{"revision":"7d66f77f1d0ff9348205a245c75cc6e3","url":"js/sw/vendor/workbox/workbox-core.prod.js"},{"revision":"c1164a2c6ee0dbe4099f435a008a7d00","url":"js/sw/vendor/workbox/workbox-cacheable-response.prod.js"},{"revision":"e640131b6725841102014e560e21d647","url":"js/sw/vendor/firebase/firebase-messaging-compat.js"},{"revision":"c9a629d733922bfe5a271fb7442e7d2d","url":"js/sw/vendor/firebase/firebase-app-compat.js"},{"revision":"d78f8eab7b18b38fba494719de4804db","url":"img/logo-ccb-light.png"},{"revision":"e9e4b7922d30b56a6abe7a18d2f8af48","url":"icons/user.png"},{"revision":"1280df887f0e62362507d1d2838eec71","url":"icons/safari-pinned-tab.svg"},{"revision":"cc9cc708e9a0caacd09cd25f25c32ac3","url":"icons/ms-icon-144x144.png"},{"revision":"aab03ed9af399f7d146ff8a9c51ae96d","url":"icons/icon-512x512.png"},{"revision":"fe39b949477ecdc47cbd8eb4b84fb0ea","url":"icons/icon-384x384.png"},{"revision":"afabfd81700092d07d6dd1a472313aaf","url":"icons/icon-256x256.png"},{"revision":"7ce4b17cca36b21129d6575124962c6e","url":"icons/icon-192x192.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/icon-128x128.png"},{"revision":"367f65061b9581fa2846a490a642b1f6","url":"icons/favicon-96x96.png"},{"revision":"e5c43a798628015cc5709a04495734e3","url":"icons/favicon-32x32.png"},{"revision":"46e80c945a6991b54b573905e47c2c4a","url":"icons/favicon-16x16.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/favicon-128x128.png"},{"revision":"121f96f3c9e71537cfb3078a78b4978d","url":"icons/apple-launch-828x1792.png"},{"revision":"495d3004f238f1cb3c8cdf759e95d9d0","url":"icons/apple-launch-750x1334.png"},{"revision":"c092d59e226573b1742f0e3f44014521","url":"icons/apple-launch-2048x2732.png"},{"revision":"5d87d86da198249158de50e52331d7de","url":"icons/apple-launch-1668x2388.png"},{"revision":"e514179c99fd26b7de6e02382cfecda0","url":"icons/apple-launch-1668x2224.png"},{"revision":"7ff54e1750aebaa29beedf5abeeccad5","url":"icons/apple-launch-1620x2160.png"},{"revision":"3cae7d354552572d14cfd53a9393ded5","url":"icons/apple-launch-1536x2048.png"},{"revision":"3051e3ead28e5bd48377b24b6fcecf2c","url":"icons/apple-launch-1290x2796.png"},{"revision":"21128a0bf6a4cfaf634d6ef8b5b142e1","url":"icons/apple-launch-1284x2778.png"},{"revision":"b3bfd03718947f8eeca5fee0467d3a25","url":"icons/apple-launch-1242x2688.png"},{"revision":"8f4e03c150d73b3d937be52937d4aad8","url":"icons/apple-launch-1242x2208.png"},{"revision":"b2a5d799798b2e7f4b06d428069e3b35","url":"icons/apple-launch-1179x2556.png"},{"revision":"92c201082d1000ec01e0af9fa2c1f002","url":"icons/apple-launch-1170x2532.png"},{"revision":"a650246dd488b11d81a130057b740a22","url":"icons/apple-launch-1125x2436.png"},{"revision":"d79610b2ac314df70e3554b1dbc4fcee","url":"icons/apple-launch-1080x2340.png"},{"revision":"cca2ffedcdeae214720aefe89e9fdcbe","url":"icons/apple-icon-180x180.png"},{"revision":"01ffc5e4414a34c50f65e1bf6d7ca7a3","url":"icons/apple-icon-167x167.png"},{"revision":"f7dd465713c1240865bb7b70370406c2","url":"icons/apple-icon-152x152.png"},{"revision":"9867a3422e5addc595886168208cc592","url":"icons/apple-icon-120x120.png"},{"revision":"0411c0e5da61b3b3e590b1715898e5ca","url":"icons/Contents.json"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"hinos/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"forms/view/index.html"},{"revision":"ea2b07ce2ca3435f0e8f7264038e50f8","url":"forms/manutencao/index.html"},{"revision":"ea2b07ce2ca3435f0e8f7264038e50f8","url":"forms/levantamento_preventiva/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"forms/contato/index.html"},{"revision":"ea2b07ce2ca3435f0e8f7264038e50f8","url":"forgot-password/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"eventos/index.html"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"evento/index.html"},{"revision":"ea2b07ce2ca3435f0e8f7264038e50f8","url":"evento/solicitar/index.html"},{"revision":"e370f015e9f4a43acb8f6192de42d35c","url":"data/tags.json"},{"revision":"6b714752ddf9accc46258f481d2eb107","url":"data/tags-circulares.json"},{"revision":"e56e759e3d764edd9eaa00ca18130bd8","url":"data/santa-ceia.json"},{"revision":"0c67f062d6c248fbad406549c816ea19","url":"data/relatorio.json"},{"revision":"416ef7202529463a618e35c6f3d32152","url":"data/ministerio.json"},{"revision":"196008493bb75371cbea968b2332aa9a","url":"data/metadata.json"},{"revision":"40dca428d551e9011732b6052391eda5","url":"data/data.json"},{"revision":"9aa9b3ddf75502f808219cc127809d1f","url":"agenda/index.html"},{"revision":"e63755708115972acfd3c882b6e9bcd6","url":"_nuxt/view.toBhRDQR.css"},{"revision":"6774117e9e16c7c63ef71caa1deb941f","url":"_nuxt/sugestoes.worker-CKYHu7_E.js"},{"revision":"9156f2a948e1809a88cbca87d5708993","url":"_nuxt/solicitar.PsSwqUop.css"},{"revision":"740fbad8247ee51d5542cc33a1a675c8","url":"_nuxt/sobre.CTp3FTow.css"},{"revision":"1241bb1feb900287ccb14310328a22c3","url":"_nuxt/settings.BXvx61R5.css"},{"revision":"a784c03c378790004948dbf2002e5f91","url":"_nuxt/servicos.DXKw4MpX.css"},{"revision":"599a523655d600a568e646c72796e230","url":"_nuxt/santa-ceia.Cz2Kh_Cy.css"},{"revision":"ced934964a92d837799d44e51ef0d1d1","url":"_nuxt/relatorio.7Jo9KL7s.css"},{"revision":"e0f0fcc3312488d67827911f167ee879","url":"_nuxt/records.ChBP0RMG.css"},{"revision":"cd1f65b7d6f91f285f0e26c102f2cc75","url":"_nuxt/recentes.DaK8ctL5.css"},{"revision":"efb090bca86f91062fec1a67f3f8950d","url":"_nuxt/periodo-ano.cidQ3Drn.css"},{"revision":"4fb95e71e24b52cf1ae7ad166c4020a5","url":"_nuxt/perfil.C1TwmE74.css"},{"revision":"a5b09d7f47ad3b3a3ac45b400c78ece7","url":"_nuxt/pages.CIZmiFH8.css"},{"revision":"97b7aa02d71cc6c541504ea10e1fee7f","url":"_nuxt/pages.3nj7Z6-3.css"},{"revision":"a86f547890ba57b50319267b1e1ad695","url":"_nuxt/ny_ufJJG.js"},{"revision":"40c2a0c90612ca71f55611a290899a6b","url":"_nuxt/noscroll.DrWb4tOw.css"},{"revision":"aa61533f2a29387ba2341e2cba4b3ae4","url":"_nuxt/navegar.CcnZmLym.css"},{"revision":"38b7f0b38a102e1b524086132952642c","url":"_nuxt/menu.B8Zv1MPp.css"},{"revision":"59154c4971da99157c72bc6bee67f55e","url":"_nuxt/manutencao.DIm-6Bk8.css"},{"revision":"1fc72e7ddbdc77a1a8624e6564ca2c39","url":"_nuxt/login.DA28MLwc.css"},{"revision":"dd63455bdd339503260917876ec47f97","url":"_nuxt/lista.Dt-AaVv_.css"},{"revision":"2996e58afd2099d18d1e0a222ca605a1","url":"_nuxt/levantamento_preventiva.D-3OeP-V.css"},{"revision":"3cac10f0f8155d0af3dc66162c4569c8","url":"_nuxt/leads.DP3_A8en.css"},{"revision":"70b1c8b576c234d52bdf3955a6c6296d","url":"_nuxt/landscape.BFEAchZd.css"},{"revision":"026e0d7acf2202a5c7f8513a3e690acc","url":"_nuxt/hinos.C01wgp59.css"},{"revision":"e1d580bc8c87679d55b0a1561835430f","url":"_nuxt/form.D8ztOVBm.css"},{"revision":"f5dadf1831c6c13c1ed5a6d0d6130ea7","url":"_nuxt/forgot-password.yKKeIOCk.css"},{"revision":"70a4a317a8b6dc6838f45970f408e899","url":"_nuxt/eventos._9-_PhVG.css"},{"revision":"dc50c8c849d6e5fbc035a88d4cf648fb","url":"_nuxt/evento.DTYwDAF5.css"},{"revision":"27db652686bbd2c7cec769d595d20eb0","url":"_nuxt/entry.7OCxrzsM.css"},{"revision":"44ecf398c8451f4823357944ac745851","url":"_nuxt/default.BllfGIqY.css"},{"revision":"21020c6731230f49ddff814c56363f03","url":"_nuxt/contato.B1VRy11C.css"},{"revision":"be68a8afc953d570ca900b2bef05db73","url":"_nuxt/clear.Cj1UNC5S.css"},{"revision":"f76910d039ae6c45052ff0ce89bc4bb5","url":"_nuxt/calendar.8d90iO7O.css"},{"revision":"a23290058c789b908cd29e28493a2627","url":"_nuxt/ampla.BdiKVozZ.css"},{"revision":"aaf83e03eba19fa468d28585ca0000a0","url":"_nuxt/agenda.CduTZFRL.css"},{"revision":"b7981d1fae85c13311b1e47d8108fd52","url":"_nuxt/aSRn5PjT.js"},{"revision":"72e60435a89d7c3d5b87d91d81927d6e","url":"_nuxt/_id_.gbDZG_pL.css"},{"revision":"187b2225592bb7c2d27082bdf3767305","url":"_nuxt/_id_.Zb13Lnmn.css"},{"revision":"a93f04f72127c97bc431d3d12a75df25","url":"_nuxt/TNnD-9dc.js"},{"revision":"13cc4c24b6e1b0a7cd472ae1d4e7505f","url":"_nuxt/N6BBtkuN.js"},{"revision":"265ed4d21f21ef41c522dbb746881052","url":"_nuxt/LoadingSpinner.B8lNEaQd.css"},{"revision":"6e2baf709fd5436745f1b39c07bc6754","url":"_nuxt/Dlq4tOQN.js"},{"revision":"b90f909745b80ce498f86c7e3c84a4dd","url":"_nuxt/Dcog4GPF.js"},{"revision":"e7c4b628676502e6b8c86715e6a198ac","url":"_nuxt/DYrN6Z_1.js"},{"revision":"f589621a67eb012119500a5f379891d8","url":"_nuxt/DTK_J19U.js"},{"revision":"2974be754402e43b4da050303634e8d3","url":"_nuxt/DK31fgMq.js"},{"revision":"2b9e73c0b45bc88e6158bf270de3855d","url":"_nuxt/DJRGeky4.js"},{"revision":"caa41dfbdaf028fb7f794db371553007","url":"_nuxt/DBvOQxVM.js"},{"revision":"3574d450604b9107870913b21dcd6052","url":"_nuxt/D8Sp8bXl.js"},{"revision":"4d35e8a8606926b26ee10f98013559a7","url":"_nuxt/D0g8jQaR.js"},{"revision":"6e0098aca43b9d7c89cbe8fd3ee40c13","url":"_nuxt/D0Dr7phT.js"},{"revision":"8d6afc1778e4ed95dcebc1fe900a0b2e","url":"_nuxt/CrRFoaza.js"},{"revision":"44f5717b4a99a32ec08cb979a932bf10","url":"_nuxt/Cpc4ze1T.js"},{"revision":"fff38e084b257f712d985393f9add490","url":"_nuxt/CfcScG8G.js"},{"revision":"ca957b5483e08d8ec9e7da1539d16e63","url":"_nuxt/CfER6Ayi.js"},{"revision":"96ce671d2cea40a935c1471e69468d51","url":"_nuxt/CWoJv1Me.js"},{"revision":"9a0d676a81f242fd9d31be81b75ec475","url":"_nuxt/CRo05o40.js"},{"revision":"3d7e1dc7dea2827ba2db3eb60316e25a","url":"_nuxt/CRhUeb37.js"},{"revision":"d8d2aaacdb51b3ab2ab267a032225757","url":"_nuxt/CRWZ1hQP.js"},{"revision":"fc8d7f63fe2da57d144d2c335e844206","url":"_nuxt/CPRkejTJ.js"},{"revision":"e3629a6d82dfa74366927d63eb554863","url":"_nuxt/CMSDwHcF.js"},{"revision":"62cc863553bf5c683868f682c7b3b2c2","url":"_nuxt/CJ0uhju4.js"},{"revision":"96391c371d9a5888b11c2817bd540eec","url":"_nuxt/C84NGh7G.js"},{"revision":"f7bcfc1aa4ffb5355708e37550b34279","url":"_nuxt/C6fmWnr0.js"},{"revision":"de5b32718cc68dc864b09d523ef3fc86","url":"_nuxt/C-YOaAjb.js"},{"revision":"c10fab76185dd121061584a3e2b1f5f4","url":"_nuxt/C-XeeD89.js"},{"revision":"89d8d730498f2225e48502fafb00c4cc","url":"_nuxt/BrWLQczm.js"},{"revision":"d2e7778d53c68e1dc87ed8324ac0874e","url":"_nuxt/BqZM8GmV.js"},{"revision":"1b844a3b9a1e48d02d488677fa0d57c9","url":"_nuxt/BpxJCOp1.js"},{"revision":"1a0cb094945ca0bff85eb59952136ab0","url":"_nuxt/BpEwKrFK.js"},{"revision":"a1e32840f5e07b64f6c74542fc31a579","url":"_nuxt/Bfdu3bVl.js"},{"revision":"747bdf5017126c338b485884acd6a085","url":"_nuxt/Bf_KEhcr.js"},{"revision":"e32b2b70f18445de821874ea22edbd9e","url":"_nuxt/BcT3gZAL.js"},{"revision":"9ffff3377f824fe4775573bb0cbc8361","url":"_nuxt/BVU27yRb.js"},{"revision":"4d1ecd18deb34397ddc6fed3f4f0d74d","url":"_nuxt/BSpcz8av.js"},{"revision":"52c9b0db961b53553fc832277a64f6e1","url":"_nuxt/BP70O4w6.js"},{"revision":"9e39962b9e57cff3f6c6bfd13526e3e9","url":"_nuxt/BM_FBGTM.js"},{"revision":"885edc708412ab9a3ecc8fd8b6dc32e6","url":"_nuxt/BJYnEfGV.js"},{"revision":"481b2c799d494f65bb550d0c32b03196","url":"_nuxt/BEBmf728.js"},{"revision":"fe655ba638e1e95c5bb5392c1743e0f6","url":"_nuxt/B6Vfd7It.js"},{"revision":"5df50123acb27cb9ee73af3bc4923638","url":"_nuxt/B4-PEGnn.js"},{"revision":"b744a5ae4df6d18c7be787c4441c824d","url":"_nuxt/B-GyfN26.js"},{"revision":"43835002d3e0eb426fa22353fde4d763","url":"_nuxt/8etlb-V_.js"},{"revision":"ee9cff130581c98076f1c2f1bc031d7e","url":"_nuxt/7tOKH82c.js"},{"revision":"d671eb219049fa9b52acfe61a5aca84c","url":"_nuxt/5XvEWtEe.js"},{"revision":"1a355eaeaead458b2d177c450779a455","url":"_nuxt/5B62ekvE.js"},{"revision":"741a2c6d89b529c494f8c53ad273ee7d","url":"_nuxt/2OCRrKOf.js"},{"revision":"ec294b13e5c5e91d1885b690667a6b73","url":"_nuxt/-E0HpxgJ.js"},{"revision":"076b46971655f39c95f60efb85749ea6","url":"_nuxt/builds/latest.json"},{"revision":"02ecacc1938366a4474af9dc3da16dc3","url":"_nuxt/builds/meta/32a494ed-f943-4f23-b8ca-ab08680a8b23.json"},{"revision":"88929e6c8f38278891bdc84e0a1bafb8","url":"500/index.html"},{"revision":"88929e6c8f38278891bdc84e0a1bafb8","url":"404/index.html"},{"revision":"88929e6c8f38278891bdc84e0a1bafb8","url":"200/index.html"}] || []);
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
