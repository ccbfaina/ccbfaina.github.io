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
      workbox.precaching.precacheAndRoute([{"revision":"cfff77eb2fb48abada7cd6fc0e904e07","url":"service-worker.js"},{"revision":"46041b0767d24770a77cca3ada6b1311","url":"manifest.webmanifest"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"index.html"},{"revision":"fe3fb4ba1af11bd08db69b42559eb245","url":"firebase-messaging-sw.js"},{"revision":"27b89616efd846aa579b3b5734343c8f","url":"favicon.ico"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"404.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"200.html"},{"revision":"ef1cc4bd9c54dcd9f743e0829d4d5592","url":"sugestoes/regional.json"},{"revision":"aa24647b96f02d6d689599e6799034a4","url":"sugestoes/nomes.json"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"sobre/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"settings/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"servicos/index.html"},{"revision":"22203dd79381b922a8453fd9003822a8","url":"screenshots/mobile.png"},{"revision":"5dd1ef12b5306cb6eb2a34b21a34ce23","url":"screenshots/desktop.png"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"santa-ceia/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"relatorio/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"records/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"recentes/index.html"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"perfil/index.html"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"pages/index.html"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"navegar/index.html"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"login/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"lista/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"lista/edit/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"lista/calendar-print/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"lista/calendar/index.html"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"leads/index.html"},{"revision":"f7863cc8fdd5df3fc7c88664e5f22773","url":"js/sw/utils.js"},{"revision":"03aa2fc3692eb28110c26a7a2448f517","url":"js/sw/logger.js"},{"revision":"dbb3e8573b59e2c645501148585fe8bd","url":"js/sw/firebase.js"},{"revision":"2cc32c31d1de207c4268a72a2198311e","url":"js/sw/database.js"},{"revision":"214a77fa9f007dd0d4652ee8e268ad73","url":"js/sw/client-manager.js"},{"revision":"2808538d6ebb922a6fff3e7e8c357541","url":"js/sw/vendor/dexie.js"},{"revision":"c2eba1515364b627c4f3d5eb6a4bee5b","url":"js/sw/vendor/workbox/workbox-sw.js"},{"revision":"d72bef0e706a8b25012dfa8aa1e4dfff","url":"js/sw/vendor/workbox/workbox-strategies.prod.js"},{"revision":"90d3aeeedbf6f25853c480d92bc51839","url":"js/sw/vendor/workbox/workbox-routing.prod.js"},{"revision":"24c50c33b7c66d7152d4ebae0ac8bd31","url":"js/sw/vendor/workbox/workbox-precaching.prod.js"},{"revision":"2c14e6d1a14b7b1db30586e38ff7a7ae","url":"js/sw/vendor/workbox/workbox-navigation-preload.prod.js"},{"revision":"0e7ae639b709c2e7c22abb64c359f85c","url":"js/sw/vendor/workbox/workbox-expiration.prod.js"},{"revision":"7d66f77f1d0ff9348205a245c75cc6e3","url":"js/sw/vendor/workbox/workbox-core.prod.js"},{"revision":"c1164a2c6ee0dbe4099f435a008a7d00","url":"js/sw/vendor/workbox/workbox-cacheable-response.prod.js"},{"revision":"e640131b6725841102014e560e21d647","url":"js/sw/vendor/firebase/firebase-messaging-compat.js"},{"revision":"c9a629d733922bfe5a271fb7442e7d2d","url":"js/sw/vendor/firebase/firebase-app-compat.js"},{"revision":"d78f8eab7b18b38fba494719de4804db","url":"img/logo-ccb-light.png"},{"revision":"e9e4b7922d30b56a6abe7a18d2f8af48","url":"icons/user.png"},{"revision":"1280df887f0e62362507d1d2838eec71","url":"icons/safari-pinned-tab.svg"},{"revision":"cc9cc708e9a0caacd09cd25f25c32ac3","url":"icons/ms-icon-144x144.png"},{"revision":"aab03ed9af399f7d146ff8a9c51ae96d","url":"icons/icon-512x512.png"},{"revision":"fe39b949477ecdc47cbd8eb4b84fb0ea","url":"icons/icon-384x384.png"},{"revision":"afabfd81700092d07d6dd1a472313aaf","url":"icons/icon-256x256.png"},{"revision":"7ce4b17cca36b21129d6575124962c6e","url":"icons/icon-192x192.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/icon-128x128.png"},{"revision":"367f65061b9581fa2846a490a642b1f6","url":"icons/favicon-96x96.png"},{"revision":"e5c43a798628015cc5709a04495734e3","url":"icons/favicon-32x32.png"},{"revision":"46e80c945a6991b54b573905e47c2c4a","url":"icons/favicon-16x16.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/favicon-128x128.png"},{"revision":"121f96f3c9e71537cfb3078a78b4978d","url":"icons/apple-launch-828x1792.png"},{"revision":"495d3004f238f1cb3c8cdf759e95d9d0","url":"icons/apple-launch-750x1334.png"},{"revision":"c092d59e226573b1742f0e3f44014521","url":"icons/apple-launch-2048x2732.png"},{"revision":"5d87d86da198249158de50e52331d7de","url":"icons/apple-launch-1668x2388.png"},{"revision":"e514179c99fd26b7de6e02382cfecda0","url":"icons/apple-launch-1668x2224.png"},{"revision":"7ff54e1750aebaa29beedf5abeeccad5","url":"icons/apple-launch-1620x2160.png"},{"revision":"3cae7d354552572d14cfd53a9393ded5","url":"icons/apple-launch-1536x2048.png"},{"revision":"3051e3ead28e5bd48377b24b6fcecf2c","url":"icons/apple-launch-1290x2796.png"},{"revision":"21128a0bf6a4cfaf634d6ef8b5b142e1","url":"icons/apple-launch-1284x2778.png"},{"revision":"b3bfd03718947f8eeca5fee0467d3a25","url":"icons/apple-launch-1242x2688.png"},{"revision":"8f4e03c150d73b3d937be52937d4aad8","url":"icons/apple-launch-1242x2208.png"},{"revision":"b2a5d799798b2e7f4b06d428069e3b35","url":"icons/apple-launch-1179x2556.png"},{"revision":"92c201082d1000ec01e0af9fa2c1f002","url":"icons/apple-launch-1170x2532.png"},{"revision":"a650246dd488b11d81a130057b740a22","url":"icons/apple-launch-1125x2436.png"},{"revision":"d79610b2ac314df70e3554b1dbc4fcee","url":"icons/apple-launch-1080x2340.png"},{"revision":"cca2ffedcdeae214720aefe89e9fdcbe","url":"icons/apple-icon-180x180.png"},{"revision":"01ffc5e4414a34c50f65e1bf6d7ca7a3","url":"icons/apple-icon-167x167.png"},{"revision":"f7dd465713c1240865bb7b70370406c2","url":"icons/apple-icon-152x152.png"},{"revision":"9867a3422e5addc595886168208cc592","url":"icons/apple-icon-120x120.png"},{"revision":"0411c0e5da61b3b3e590b1715898e5ca","url":"icons/Contents.json"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"hinos/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"forms/view/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"forms/manutencao/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"forms/levantamento_preventiva/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"forms/contato/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"forgot-password/index.html"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"eventos/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"evento/index.html"},{"revision":"ca3ea491c12f82e6a29d42629df9dca0","url":"evento/solicitar/index.html"},{"revision":"5cafd7bb752521a507d7c87141a2900f","url":"data/tags.json"},{"revision":"6b714752ddf9accc46258f481d2eb107","url":"data/tags-circulares.json"},{"revision":"e56e759e3d764edd9eaa00ca18130bd8","url":"data/santa-ceia.json"},{"revision":"0c67f062d6c248fbad406549c816ea19","url":"data/relatorio.json"},{"revision":"416ef7202529463a618e35c6f3d32152","url":"data/ministerio.json"},{"revision":"196008493bb75371cbea968b2332aa9a","url":"data/metadata.json"},{"revision":"d15b4a22b3cb4b091954c2788282c3f1","url":"data/data.json"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"agenda/index.html"},{"revision":"e63755708115972acfd3c882b6e9bcd6","url":"_nuxt/view.toBhRDQR.css"},{"revision":"743403653bfcccca453fcb039df24718","url":"_nuxt/useHolidays._FbjFjsv.css"},{"revision":"6774117e9e16c7c63ef71caa1deb941f","url":"_nuxt/sugestoes.worker-CKYHu7_E.js"},{"revision":"9156f2a948e1809a88cbca87d5708993","url":"_nuxt/solicitar.PsSwqUop.css"},{"revision":"740fbad8247ee51d5542cc33a1a675c8","url":"_nuxt/sobre.CTp3FTow.css"},{"revision":"1241bb1feb900287ccb14310328a22c3","url":"_nuxt/settings.BXvx61R5.css"},{"revision":"a784c03c378790004948dbf2002e5f91","url":"_nuxt/servicos.DXKw4MpX.css"},{"revision":"599a523655d600a568e646c72796e230","url":"_nuxt/santa-ceia.Cz2Kh_Cy.css"},{"revision":"9f3aefb68f641cdcc771b42c503e6174","url":"_nuxt/rqzGTMi9.js"},{"revision":"ced934964a92d837799d44e51ef0d1d1","url":"_nuxt/relatorio.7Jo9KL7s.css"},{"revision":"e0f0fcc3312488d67827911f167ee879","url":"_nuxt/records.ChBP0RMG.css"},{"revision":"cd1f65b7d6f91f285f0e26c102f2cc75","url":"_nuxt/recentes.DaK8ctL5.css"},{"revision":"4fb95e71e24b52cf1ae7ad166c4020a5","url":"_nuxt/perfil.C1TwmE74.css"},{"revision":"a5b09d7f47ad3b3a3ac45b400c78ece7","url":"_nuxt/pages.CIZmiFH8.css"},{"revision":"97b7aa02d71cc6c541504ea10e1fee7f","url":"_nuxt/pages.3nj7Z6-3.css"},{"revision":"a86f547890ba57b50319267b1e1ad695","url":"_nuxt/ny_ufJJG.js"},{"revision":"40c2a0c90612ca71f55611a290899a6b","url":"_nuxt/noscroll.DrWb4tOw.css"},{"revision":"aa61533f2a29387ba2341e2cba4b3ae4","url":"_nuxt/navegar.CcnZmLym.css"},{"revision":"38b7f0b38a102e1b524086132952642c","url":"_nuxt/menu.B8Zv1MPp.css"},{"revision":"59154c4971da99157c72bc6bee67f55e","url":"_nuxt/manutencao.DIm-6Bk8.css"},{"revision":"1fc72e7ddbdc77a1a8624e6564ca2c39","url":"_nuxt/login.DA28MLwc.css"},{"revision":"dd63455bdd339503260917876ec47f97","url":"_nuxt/lista.Dt-AaVv_.css"},{"revision":"2996e58afd2099d18d1e0a222ca605a1","url":"_nuxt/levantamento_preventiva.D-3OeP-V.css"},{"revision":"3cac10f0f8155d0af3dc66162c4569c8","url":"_nuxt/leads.DP3_A8en.css"},{"revision":"70b1c8b576c234d52bdf3955a6c6296d","url":"_nuxt/landscape.BFEAchZd.css"},{"revision":"026e0d7acf2202a5c7f8513a3e690acc","url":"_nuxt/hinos.C01wgp59.css"},{"revision":"8e0a4ee067e3a329d56e1688ef0ac6f5","url":"_nuxt/hJa4tNEY.js"},{"revision":"e1d580bc8c87679d55b0a1561835430f","url":"_nuxt/form.D8ztOVBm.css"},{"revision":"f5dadf1831c6c13c1ed5a6d0d6130ea7","url":"_nuxt/forgot-password.yKKeIOCk.css"},{"revision":"70a4a317a8b6dc6838f45970f408e899","url":"_nuxt/eventos._9-_PhVG.css"},{"revision":"dc50c8c849d6e5fbc035a88d4cf648fb","url":"_nuxt/evento.DTYwDAF5.css"},{"revision":"27db652686bbd2c7cec769d595d20eb0","url":"_nuxt/entry.7OCxrzsM.css"},{"revision":"44ecf398c8451f4823357944ac745851","url":"_nuxt/default.BllfGIqY.css"},{"revision":"21020c6731230f49ddff814c56363f03","url":"_nuxt/contato.B1VRy11C.css"},{"revision":"be68a8afc953d570ca900b2bef05db73","url":"_nuxt/clear.Cj1UNC5S.css"},{"revision":"4908fd35b9adf41f97dce27d57852c6a","url":"_nuxt/calendar.VQAOJkql.css"},{"revision":"2bf55a3e7016d975decc4d777880f464","url":"_nuxt/calendar-print.BDf46ykz.css"},{"revision":"4ad2f9210e1c2607e786a7765eebf2be","url":"_nuxt/b5CLYTWL.js"},{"revision":"a23290058c789b908cd29e28493a2627","url":"_nuxt/ampla.BdiKVozZ.css"},{"revision":"aaf83e03eba19fa468d28585ca0000a0","url":"_nuxt/agenda.CduTZFRL.css"},{"revision":"72e60435a89d7c3d5b87d91d81927d6e","url":"_nuxt/_id_.gbDZG_pL.css"},{"revision":"187b2225592bb7c2d27082bdf3767305","url":"_nuxt/_id_.Zb13Lnmn.css"},{"revision":"d282c28dce15df68998a4274e37c3046","url":"_nuxt/ZYEDMCcv.js"},{"revision":"b4736a5c1e0bd13461e0e459d4260e4d","url":"_nuxt/TAXqTJak.js"},{"revision":"265ed4d21f21ef41c522dbb746881052","url":"_nuxt/LoadingSpinner.B8lNEaQd.css"},{"revision":"a2bed2e98f16f589e4deb442c8872b35","url":"_nuxt/EW2hSyNB.js"},{"revision":"6e2baf709fd5436745f1b39c07bc6754","url":"_nuxt/Dlq4tOQN.js"},{"revision":"f92cea3eb8be140113d531d181586c4b","url":"_nuxt/DjVNq9_F.js"},{"revision":"9f8bef976ff89fa862350a2bfdc965fc","url":"_nuxt/DdtGFQd5.js"},{"revision":"82393a6d354fdb22e2438faea237d4de","url":"_nuxt/DVtGxvfi.js"},{"revision":"a2baad5af0b7f88666d2acaf325d1691","url":"_nuxt/DVJljcp-.js"},{"revision":"000960b47e9c1d0be45e67793be6b211","url":"_nuxt/DTVWXuTN.js"},{"revision":"3bf6ba94e2dd56b7cec28aaeafa0298c","url":"_nuxt/DRsDGCAT.js"},{"revision":"2170f2e0d60851286373c8ec363ce0b5","url":"_nuxt/DL0lefmJ.js"},{"revision":"fb3c8dc8516fc9212285a7132ba5b76a","url":"_nuxt/DFyqQsAh.js"},{"revision":"d1a5cc9a1552619d6454f7ce70960024","url":"_nuxt/DBgrwQan.js"},{"revision":"9a84fbb54a79084d7f0e7a37c1602ba5","url":"_nuxt/D8wMP0Ho.js"},{"revision":"1327274fc90e2816e2c0bc2291e9fcad","url":"_nuxt/D1jKvG1d.js"},{"revision":"6e0098aca43b9d7c89cbe8fd3ee40c13","url":"_nuxt/D0Dr7phT.js"},{"revision":"fbefe311e11748b65c60b021a550813d","url":"_nuxt/CvxNQmvi.js"},{"revision":"e40c71472e27c90bf4c0b58e0e070afd","url":"_nuxt/Cv7hmohw.js"},{"revision":"759cb255611b469377bc9282c9ac3460","url":"_nuxt/CtajXUVw.js"},{"revision":"51f503cb87485c2877dd435e0b348158","url":"_nuxt/Coz3EZpf.js"},{"revision":"29c7d040f58aacb61c36214337526e17","url":"_nuxt/Co8XjK9k.js"},{"revision":"6ee4411c6a739b257c3baf4c8b2bc71b","url":"_nuxt/Cj_ZqwUc.js"},{"revision":"9756cc514be7265f69a88f836b8c9dbe","url":"_nuxt/CXJdERCu.js"},{"revision":"3c6e92842598686fd548cfef795c001a","url":"_nuxt/CS07yZIe.js"},{"revision":"6922298b9d573ecf0d8e31840c0782db","url":"_nuxt/COkYMAuv.js"},{"revision":"eeb1b9a0d7eef8de442b3a0b46516fa2","url":"_nuxt/COVhF2iW.js"},{"revision":"07ab00f1a9f97c06381606cfbf247fe8","url":"_nuxt/CBRheINt.js"},{"revision":"ba4e0cdddf0e99f05e060513283856bd","url":"_nuxt/C8JYqaTx.js"},{"revision":"75d0a11f8383b181612be085aeb20dd5","url":"_nuxt/C7MJ4Sox.js"},{"revision":"663fe5df6b9a485802a7c045de1a5d5d","url":"_nuxt/C6xacuxn.js"},{"revision":"141dfc1fe1402de7c54565998582bf12","url":"_nuxt/C5g7ihb8.js"},{"revision":"93083a06b90d4285c77317fa83f52078","url":"_nuxt/C0gZU0B3.js"},{"revision":"2421da2c1df357b2563129163b77d1cb","url":"_nuxt/BxAYFizt.js"},{"revision":"5d57629c2d400abb713095a5f1788ee2","url":"_nuxt/BrQpVQQ0.js"},{"revision":"ddaab7f96410598ec2ae7370b82a8b88","url":"_nuxt/BqNuPrkL.js"},{"revision":"83014ffb9fe58654ad2e5cbb44ced545","url":"_nuxt/Bn9VTbyB.js"},{"revision":"0a3348d8ae49b384c09b12b51b86c9db","url":"_nuxt/BkqKOpmD.js"},{"revision":"0ca0e90b4292150799288d515494c09d","url":"_nuxt/Bh4KifVs.js"},{"revision":"4d063e4fab57bf422590e8493c8543c0","url":"_nuxt/BYUJujH2.js"},{"revision":"ed27dee48ff00875cc547f9ca92ad572","url":"_nuxt/BUhdTAIY.js"},{"revision":"b397147d048b10172520329aecca76fb","url":"_nuxt/BJeSyAlo.js"},{"revision":"ad24c327a4f7e821a8de683245f84188","url":"_nuxt/BJN3S5O_.js"},{"revision":"34beacbb95c8d2801bfe2520870ee59a","url":"_nuxt/BEeo3lyT.js"},{"revision":"0a61846cb5744509b995dc4432b5f3bb","url":"_nuxt/BAWCvJMo.js"},{"revision":"6621e59650afb6d352c20a583d671db4","url":"_nuxt/B8azBVPu.js"},{"revision":"51a623dcdb1dc4086e62ece96c7d76c0","url":"_nuxt/B3qDId-K.js"},{"revision":"6976dc22b8b339e964b1e7c6f27cce92","url":"_nuxt/builds/latest.json"},{"revision":"6e922340b760cbdc21aa700eae49d755","url":"_nuxt/builds/meta/9c404244-bc69-40a8-9622-4d338834919d.json"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"500/index.html"},{"revision":"233fd25e763d8191dbcabda2e1b90897","url":"404/index.html"},{"revision":"d08e439be24b2517391c40b52aef08a3","url":"200/index.html"}] || []);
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
