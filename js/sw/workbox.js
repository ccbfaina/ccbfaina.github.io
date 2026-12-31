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
      workbox.precaching.precacheAndRoute([{"revision":"cfff77eb2fb48abada7cd6fc0e904e07","url":"service-worker.js"},{"revision":"46041b0767d24770a77cca3ada6b1311","url":"manifest.webmanifest"},{"revision":"4d4e9ff0f88b190a5c955feeb2198216","url":"index.html"},{"revision":"fe3fb4ba1af11bd08db69b42559eb245","url":"firebase-messaging-sw.js"},{"revision":"27b89616efd846aa579b3b5734343c8f","url":"favicon.ico"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"404.html"},{"revision":"4d4e9ff0f88b190a5c955feeb2198216","url":"200.html"},{"revision":"ef1cc4bd9c54dcd9f743e0829d4d5592","url":"sugestoes/regional.json"},{"revision":"aa24647b96f02d6d689599e6799034a4","url":"sugestoes/nomes.json"},{"revision":"4e0b944d25afd5f4f5f1b40d454ca63f","url":"sobre/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"settings/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"servicos/index.html"},{"revision":"22203dd79381b922a8453fd9003822a8","url":"screenshots/mobile.png"},{"revision":"5dd1ef12b5306cb6eb2a34b21a34ce23","url":"screenshots/desktop.png"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"santa-ceia/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"relatorio/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"records/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"recentes/index.html"},{"revision":"4e0b944d25afd5f4f5f1b40d454ca63f","url":"perfil/index.html"},{"revision":"4e0b944d25afd5f4f5f1b40d454ca63f","url":"pages/index.html"},{"revision":"4e0b944d25afd5f4f5f1b40d454ca63f","url":"navegar/index.html"},{"revision":"4e0b944d25afd5f4f5f1b40d454ca63f","url":"login/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"lista/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"lista/edit/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"lista/calendar-print/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"lista/calendar/index.html"},{"revision":"4e0b944d25afd5f4f5f1b40d454ca63f","url":"leads/index.html"},{"revision":"f7863cc8fdd5df3fc7c88664e5f22773","url":"js/sw/utils.js"},{"revision":"03aa2fc3692eb28110c26a7a2448f517","url":"js/sw/logger.js"},{"revision":"dbb3e8573b59e2c645501148585fe8bd","url":"js/sw/firebase.js"},{"revision":"2cc32c31d1de207c4268a72a2198311e","url":"js/sw/database.js"},{"revision":"214a77fa9f007dd0d4652ee8e268ad73","url":"js/sw/client-manager.js"},{"revision":"2808538d6ebb922a6fff3e7e8c357541","url":"js/sw/vendor/dexie.js"},{"revision":"c2eba1515364b627c4f3d5eb6a4bee5b","url":"js/sw/vendor/workbox/workbox-sw.js"},{"revision":"d72bef0e706a8b25012dfa8aa1e4dfff","url":"js/sw/vendor/workbox/workbox-strategies.prod.js"},{"revision":"90d3aeeedbf6f25853c480d92bc51839","url":"js/sw/vendor/workbox/workbox-routing.prod.js"},{"revision":"24c50c33b7c66d7152d4ebae0ac8bd31","url":"js/sw/vendor/workbox/workbox-precaching.prod.js"},{"revision":"2c14e6d1a14b7b1db30586e38ff7a7ae","url":"js/sw/vendor/workbox/workbox-navigation-preload.prod.js"},{"revision":"0e7ae639b709c2e7c22abb64c359f85c","url":"js/sw/vendor/workbox/workbox-expiration.prod.js"},{"revision":"7d66f77f1d0ff9348205a245c75cc6e3","url":"js/sw/vendor/workbox/workbox-core.prod.js"},{"revision":"c1164a2c6ee0dbe4099f435a008a7d00","url":"js/sw/vendor/workbox/workbox-cacheable-response.prod.js"},{"revision":"e640131b6725841102014e560e21d647","url":"js/sw/vendor/firebase/firebase-messaging-compat.js"},{"revision":"c9a629d733922bfe5a271fb7442e7d2d","url":"js/sw/vendor/firebase/firebase-app-compat.js"},{"revision":"d78f8eab7b18b38fba494719de4804db","url":"img/logo-ccb-light.png"},{"revision":"e9e4b7922d30b56a6abe7a18d2f8af48","url":"icons/user.png"},{"revision":"1280df887f0e62362507d1d2838eec71","url":"icons/safari-pinned-tab.svg"},{"revision":"cc9cc708e9a0caacd09cd25f25c32ac3","url":"icons/ms-icon-144x144.png"},{"revision":"aab03ed9af399f7d146ff8a9c51ae96d","url":"icons/icon-512x512.png"},{"revision":"fe39b949477ecdc47cbd8eb4b84fb0ea","url":"icons/icon-384x384.png"},{"revision":"afabfd81700092d07d6dd1a472313aaf","url":"icons/icon-256x256.png"},{"revision":"7ce4b17cca36b21129d6575124962c6e","url":"icons/icon-192x192.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/icon-128x128.png"},{"revision":"367f65061b9581fa2846a490a642b1f6","url":"icons/favicon-96x96.png"},{"revision":"e5c43a798628015cc5709a04495734e3","url":"icons/favicon-32x32.png"},{"revision":"46e80c945a6991b54b573905e47c2c4a","url":"icons/favicon-16x16.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/favicon-128x128.png"},{"revision":"121f96f3c9e71537cfb3078a78b4978d","url":"icons/apple-launch-828x1792.png"},{"revision":"495d3004f238f1cb3c8cdf759e95d9d0","url":"icons/apple-launch-750x1334.png"},{"revision":"c092d59e226573b1742f0e3f44014521","url":"icons/apple-launch-2048x2732.png"},{"revision":"5d87d86da198249158de50e52331d7de","url":"icons/apple-launch-1668x2388.png"},{"revision":"e514179c99fd26b7de6e02382cfecda0","url":"icons/apple-launch-1668x2224.png"},{"revision":"7ff54e1750aebaa29beedf5abeeccad5","url":"icons/apple-launch-1620x2160.png"},{"revision":"3cae7d354552572d14cfd53a9393ded5","url":"icons/apple-launch-1536x2048.png"},{"revision":"3051e3ead28e5bd48377b24b6fcecf2c","url":"icons/apple-launch-1290x2796.png"},{"revision":"21128a0bf6a4cfaf634d6ef8b5b142e1","url":"icons/apple-launch-1284x2778.png"},{"revision":"b3bfd03718947f8eeca5fee0467d3a25","url":"icons/apple-launch-1242x2688.png"},{"revision":"8f4e03c150d73b3d937be52937d4aad8","url":"icons/apple-launch-1242x2208.png"},{"revision":"b2a5d799798b2e7f4b06d428069e3b35","url":"icons/apple-launch-1179x2556.png"},{"revision":"92c201082d1000ec01e0af9fa2c1f002","url":"icons/apple-launch-1170x2532.png"},{"revision":"a650246dd488b11d81a130057b740a22","url":"icons/apple-launch-1125x2436.png"},{"revision":"d79610b2ac314df70e3554b1dbc4fcee","url":"icons/apple-launch-1080x2340.png"},{"revision":"cca2ffedcdeae214720aefe89e9fdcbe","url":"icons/apple-icon-180x180.png"},{"revision":"01ffc5e4414a34c50f65e1bf6d7ca7a3","url":"icons/apple-icon-167x167.png"},{"revision":"f7dd465713c1240865bb7b70370406c2","url":"icons/apple-icon-152x152.png"},{"revision":"9867a3422e5addc595886168208cc592","url":"icons/apple-icon-120x120.png"},{"revision":"0411c0e5da61b3b3e590b1715898e5ca","url":"icons/Contents.json"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"hinos/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"forms/view/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"forms/manutencao/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"forms/levantamento_preventiva/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"forms/contato/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"forgot-password/index.html"},{"revision":"4e0b944d25afd5f4f5f1b40d454ca63f","url":"eventos/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"evento/index.html"},{"revision":"9f8f50f7842f693c658ee7d5cf0a2f97","url":"evento/solicitar/index.html"},{"revision":"e370f015e9f4a43acb8f6192de42d35c","url":"data/tags.json"},{"revision":"6b714752ddf9accc46258f481d2eb107","url":"data/tags-circulares.json"},{"revision":"e56e759e3d764edd9eaa00ca18130bd8","url":"data/santa-ceia.json"},{"revision":"0c67f062d6c248fbad406549c816ea19","url":"data/relatorio.json"},{"revision":"416ef7202529463a618e35c6f3d32152","url":"data/ministerio.json"},{"revision":"196008493bb75371cbea968b2332aa9a","url":"data/metadata.json"},{"revision":"40dca428d551e9011732b6052391eda5","url":"data/data.json"},{"revision":"4e0b944d25afd5f4f5f1b40d454ca63f","url":"agenda/index.html"},{"revision":"e63755708115972acfd3c882b6e9bcd6","url":"_nuxt/view.toBhRDQR.css"},{"revision":"8027b1c52ea0161933514334ec31f0ef","url":"_nuxt/useHolidays.CWrkgQ4u.css"},{"revision":"2c8f5f6fb2f2c3c854dcdc2757bbac2c","url":"_nuxt/u-LMLkGr.js"},{"revision":"6774117e9e16c7c63ef71caa1deb941f","url":"_nuxt/sugestoes.worker-CKYHu7_E.js"},{"revision":"9156f2a948e1809a88cbca87d5708993","url":"_nuxt/solicitar.PsSwqUop.css"},{"revision":"740fbad8247ee51d5542cc33a1a675c8","url":"_nuxt/sobre.CTp3FTow.css"},{"revision":"1241bb1feb900287ccb14310328a22c3","url":"_nuxt/settings.BXvx61R5.css"},{"revision":"a784c03c378790004948dbf2002e5f91","url":"_nuxt/servicos.DXKw4MpX.css"},{"revision":"599a523655d600a568e646c72796e230","url":"_nuxt/santa-ceia.Cz2Kh_Cy.css"},{"revision":"4ac30248c7e7378f1cc58c9416d4c5d0","url":"_nuxt/rrkOiZHn.js"},{"revision":"ced934964a92d837799d44e51ef0d1d1","url":"_nuxt/relatorio.7Jo9KL7s.css"},{"revision":"e0f0fcc3312488d67827911f167ee879","url":"_nuxt/records.ChBP0RMG.css"},{"revision":"cd1f65b7d6f91f285f0e26c102f2cc75","url":"_nuxt/recentes.DaK8ctL5.css"},{"revision":"4fb95e71e24b52cf1ae7ad166c4020a5","url":"_nuxt/perfil.C1TwmE74.css"},{"revision":"a5b09d7f47ad3b3a3ac45b400c78ece7","url":"_nuxt/pages.CIZmiFH8.css"},{"revision":"97b7aa02d71cc6c541504ea10e1fee7f","url":"_nuxt/pages.3nj7Z6-3.css"},{"revision":"726262c379c330ea1e927128d8bc81ce","url":"_nuxt/ozj8NXJH.js"},{"revision":"a86f547890ba57b50319267b1e1ad695","url":"_nuxt/ny_ufJJG.js"},{"revision":"40c2a0c90612ca71f55611a290899a6b","url":"_nuxt/noscroll.DrWb4tOw.css"},{"revision":"aa61533f2a29387ba2341e2cba4b3ae4","url":"_nuxt/navegar.CcnZmLym.css"},{"revision":"ed4d8f09f46c67e7564956e0ec9b2b8e","url":"_nuxt/n674T95H.js"},{"revision":"38b7f0b38a102e1b524086132952642c","url":"_nuxt/menu.B8Zv1MPp.css"},{"revision":"59154c4971da99157c72bc6bee67f55e","url":"_nuxt/manutencao.DIm-6Bk8.css"},{"revision":"b74cc6d9915a77da1e47339e773e1d37","url":"_nuxt/mOELRRSP.js"},{"revision":"1fc72e7ddbdc77a1a8624e6564ca2c39","url":"_nuxt/login.DA28MLwc.css"},{"revision":"dd63455bdd339503260917876ec47f97","url":"_nuxt/lista.Dt-AaVv_.css"},{"revision":"2996e58afd2099d18d1e0a222ca605a1","url":"_nuxt/levantamento_preventiva.D-3OeP-V.css"},{"revision":"3cac10f0f8155d0af3dc66162c4569c8","url":"_nuxt/leads.DP3_A8en.css"},{"revision":"70b1c8b576c234d52bdf3955a6c6296d","url":"_nuxt/landscape.BFEAchZd.css"},{"revision":"026e0d7acf2202a5c7f8513a3e690acc","url":"_nuxt/hinos.C01wgp59.css"},{"revision":"e1d580bc8c87679d55b0a1561835430f","url":"_nuxt/form.D8ztOVBm.css"},{"revision":"f5dadf1831c6c13c1ed5a6d0d6130ea7","url":"_nuxt/forgot-password.yKKeIOCk.css"},{"revision":"91a5f7dbce387934e144670347093273","url":"_nuxt/fP9peB_g.js"},{"revision":"70a4a317a8b6dc6838f45970f408e899","url":"_nuxt/eventos._9-_PhVG.css"},{"revision":"dc50c8c849d6e5fbc035a88d4cf648fb","url":"_nuxt/evento.DTYwDAF5.css"},{"revision":"27db652686bbd2c7cec769d595d20eb0","url":"_nuxt/entry.7OCxrzsM.css"},{"revision":"cab0d2db200e02853ba0f0a6a8289a42","url":"_nuxt/e9ftr835.js"},{"revision":"44ecf398c8451f4823357944ac745851","url":"_nuxt/default.BllfGIqY.css"},{"revision":"21020c6731230f49ddff814c56363f03","url":"_nuxt/contato.B1VRy11C.css"},{"revision":"be68a8afc953d570ca900b2bef05db73","url":"_nuxt/clear.Cj1UNC5S.css"},{"revision":"b0d98d2f6a29d2161434a4b24c45a552","url":"_nuxt/calendar.DZqNSHAA.css"},{"revision":"5c868d5e834ddf3883993b848f95b5dc","url":"_nuxt/calendar-print.DlDKuUL3.css"},{"revision":"a23290058c789b908cd29e28493a2627","url":"_nuxt/ampla.BdiKVozZ.css"},{"revision":"aaf83e03eba19fa468d28585ca0000a0","url":"_nuxt/agenda.CduTZFRL.css"},{"revision":"72e60435a89d7c3d5b87d91d81927d6e","url":"_nuxt/_id_.gbDZG_pL.css"},{"revision":"187b2225592bb7c2d27082bdf3767305","url":"_nuxt/_id_.Zb13Lnmn.css"},{"revision":"b32052727e87326d3e5269b41c3b760b","url":"_nuxt/ZYgnqqBs.js"},{"revision":"d035c80ba06cdc9465383504f7174599","url":"_nuxt/XqshRPit.js"},{"revision":"e733fab2396e12ffa453bd0e81aae7fa","url":"_nuxt/W-Gtd7VI.js"},{"revision":"9d7368d66535e74ac28e59d98e44dd32","url":"_nuxt/SRphu9YW.js"},{"revision":"47505dd28017918f8fcaea129579c7fb","url":"_nuxt/S51y6G-o.js"},{"revision":"153d59fedc4119cf934d38d82009b828","url":"_nuxt/OL1XR_zT.js"},{"revision":"f669d681a7d31d56ca61511d2c3b43af","url":"_nuxt/MLeYfeYe.js"},{"revision":"265ed4d21f21ef41c522dbb746881052","url":"_nuxt/LoadingSpinner.B8lNEaQd.css"},{"revision":"ef39e6dcc571ac5f69877db13c841f51","url":"_nuxt/JWBryk4J.js"},{"revision":"54a12f1d5ede64c165410aee44deed25","url":"_nuxt/H8U3LEca.js"},{"revision":"17ae220cd3028299b94db4fb70b10164","url":"_nuxt/EihC1JC4.js"},{"revision":"6e2baf709fd5436745f1b39c07bc6754","url":"_nuxt/Dlq4tOQN.js"},{"revision":"e73feb0576320010dfb0cae51d0635bc","url":"_nuxt/DaqACRqK.js"},{"revision":"0fd69f3d68196da35ef5e1ffa53cd6ed","url":"_nuxt/DYjbU4Vp.js"},{"revision":"9153cf90e4b6fe261923e002690b3676","url":"_nuxt/DTlRlfSO.js"},{"revision":"5c872a95f4f460fdd72cdd5cea54b447","url":"_nuxt/DQrBErOd.js"},{"revision":"91d6812327858facedc24e52ccf29be8","url":"_nuxt/DKndi84Y.js"},{"revision":"fa4e54fc022db85b3846f9efc9380d26","url":"_nuxt/DIBHFhAz.js"},{"revision":"d49d85935fd70d361920edf618b4cd0e","url":"_nuxt/DGhQ25iL.js"},{"revision":"90491d9d7407ae661fbc376893b119aa","url":"_nuxt/DDGf5nBx.js"},{"revision":"6e0098aca43b9d7c89cbe8fd3ee40c13","url":"_nuxt/D0Dr7phT.js"},{"revision":"384cf123350bf28c52eb94f1f6b45d31","url":"_nuxt/CyGCBLDK.js"},{"revision":"bf3d751007fb73958612fa2e81e26833","url":"_nuxt/Cx0ycC07.js"},{"revision":"853b2d47e67c8950f60407bc4f37dfa8","url":"_nuxt/Cqp9Hw-s.js"},{"revision":"aa2e212b9ce8f6b809678fa2fdb76201","url":"_nuxt/CQNQBx6j.js"},{"revision":"2d99f6256a79fa4875433d06586a1850","url":"_nuxt/COBvQUIz.js"},{"revision":"32c85e1596313bd66bcc31166e0fc6c7","url":"_nuxt/CMElee-g.js"},{"revision":"c3f6e8bcd9a9c616a5522704c27e8091","url":"_nuxt/CJmKC7RK.js"},{"revision":"cf39af9ba9fe3486e2eb951b54d522ed","url":"_nuxt/CImV7jrZ.js"},{"revision":"b5ea736d0169620d8db998fe7d787a96","url":"_nuxt/C9dlEz-L.js"},{"revision":"a3c76cd4628ff105c7d336e14d77bf6b","url":"_nuxt/C5vJwz8l.js"},{"revision":"72762a335a72fe1d810005ac16778cf3","url":"_nuxt/BxUHQwOq.js"},{"revision":"5b1d2a8eef6e0551879c1803e778c666","url":"_nuxt/BwDf_SLs.js"},{"revision":"ef140bbbfbba6a21ba504d8bc0acc0d0","url":"_nuxt/BjsF_qGw.js"},{"revision":"8e96d69ad408f5382fd5bacb8880646c","url":"_nuxt/BYrH9f5X.js"},{"revision":"11229127a5aef562b82992e1d20a911b","url":"_nuxt/BY_iYCoY.js"},{"revision":"ffcd0b965f42ade14f194fe901228638","url":"_nuxt/BWwnmfJw.js"},{"revision":"5e04f3648b24bdc2c5cc098387d4ca16","url":"_nuxt/BWk4FkIy.js"},{"revision":"0b15ea13fa7f6f6cf5dca430981dcd2e","url":"_nuxt/BO3csikZ.js"},{"revision":"4082d236b0b8496a87dfe50db91e2978","url":"_nuxt/BIDH1hor.js"},{"revision":"cb2c563af92e3bbe49cfddec431d55b5","url":"_nuxt/BCPh4HGa.js"},{"revision":"e37b8662fba197748ac4ff1ec31a0333","url":"_nuxt/B9Ad0Y0Y.js"},{"revision":"8d9cee4920e9681e06ba20137a60d2dd","url":"_nuxt/B-aUof6O.js"},{"revision":"7c2311f8e917f65b71426da49cfb1f54","url":"_nuxt/6-RijZBs.js"},{"revision":"7a3940aa2f63dc4412d90ebfd10745b9","url":"_nuxt/builds/latest.json"},{"revision":"fb9437ac289d0d2f58b9428184b24985","url":"_nuxt/builds/meta/3a4fbbcc-c0e6-4e02-b792-4721a709ab26.json"},{"revision":"4e0b944d25afd5f4f5f1b40d454ca63f","url":"500/index.html"},{"revision":"2c8c64b12fca840c73a66c9469777d97","url":"404/index.html"},{"revision":"2c8c64b12fca840c73a66c9469777d97","url":"200/index.html"}] || []);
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
