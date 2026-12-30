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
      workbox.precaching.precacheAndRoute([{"revision":"cfff77eb2fb48abada7cd6fc0e904e07","url":"service-worker.js"},{"revision":"46041b0767d24770a77cca3ada6b1311","url":"manifest.webmanifest"},{"revision":"4653029d2710ad5f7885bf5008c399d1","url":"index.html"},{"revision":"fe3fb4ba1af11bd08db69b42559eb245","url":"firebase-messaging-sw.js"},{"revision":"27b89616efd846aa579b3b5734343c8f","url":"favicon.ico"},{"revision":"4653029d2710ad5f7885bf5008c399d1","url":"404.html"},{"revision":"4653029d2710ad5f7885bf5008c399d1","url":"200.html"},{"revision":"ef1cc4bd9c54dcd9f743e0829d4d5592","url":"sugestoes/regional.json"},{"revision":"aa24647b96f02d6d689599e6799034a4","url":"sugestoes/nomes.json"},{"revision":"5bf1f0e108240407c21b4b20256b9444","url":"sobre/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"settings/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"servicos/index.html"},{"revision":"22203dd79381b922a8453fd9003822a8","url":"screenshots/mobile.png"},{"revision":"5dd1ef12b5306cb6eb2a34b21a34ce23","url":"screenshots/desktop.png"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"santa-ceia/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"relatorio/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"records/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"recentes/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"perfil/index.html"},{"revision":"5bf1f0e108240407c21b4b20256b9444","url":"pages/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"navegar/index.html"},{"revision":"5bf1f0e108240407c21b4b20256b9444","url":"login/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"lista/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"lista/edit/index.html"},{"revision":"4653029d2710ad5f7885bf5008c399d1","url":"lista/calendar-print/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"lista/calendar/index.html"},{"revision":"5bf1f0e108240407c21b4b20256b9444","url":"leads/index.html"},{"revision":"f7863cc8fdd5df3fc7c88664e5f22773","url":"js/sw/utils.js"},{"revision":"03aa2fc3692eb28110c26a7a2448f517","url":"js/sw/logger.js"},{"revision":"dbb3e8573b59e2c645501148585fe8bd","url":"js/sw/firebase.js"},{"revision":"2cc32c31d1de207c4268a72a2198311e","url":"js/sw/database.js"},{"revision":"214a77fa9f007dd0d4652ee8e268ad73","url":"js/sw/client-manager.js"},{"revision":"2808538d6ebb922a6fff3e7e8c357541","url":"js/sw/vendor/dexie.js"},{"revision":"c2eba1515364b627c4f3d5eb6a4bee5b","url":"js/sw/vendor/workbox/workbox-sw.js"},{"revision":"d72bef0e706a8b25012dfa8aa1e4dfff","url":"js/sw/vendor/workbox/workbox-strategies.prod.js"},{"revision":"90d3aeeedbf6f25853c480d92bc51839","url":"js/sw/vendor/workbox/workbox-routing.prod.js"},{"revision":"24c50c33b7c66d7152d4ebae0ac8bd31","url":"js/sw/vendor/workbox/workbox-precaching.prod.js"},{"revision":"2c14e6d1a14b7b1db30586e38ff7a7ae","url":"js/sw/vendor/workbox/workbox-navigation-preload.prod.js"},{"revision":"0e7ae639b709c2e7c22abb64c359f85c","url":"js/sw/vendor/workbox/workbox-expiration.prod.js"},{"revision":"7d66f77f1d0ff9348205a245c75cc6e3","url":"js/sw/vendor/workbox/workbox-core.prod.js"},{"revision":"c1164a2c6ee0dbe4099f435a008a7d00","url":"js/sw/vendor/workbox/workbox-cacheable-response.prod.js"},{"revision":"e640131b6725841102014e560e21d647","url":"js/sw/vendor/firebase/firebase-messaging-compat.js"},{"revision":"c9a629d733922bfe5a271fb7442e7d2d","url":"js/sw/vendor/firebase/firebase-app-compat.js"},{"revision":"d78f8eab7b18b38fba494719de4804db","url":"img/logo-ccb-light.png"},{"revision":"e9e4b7922d30b56a6abe7a18d2f8af48","url":"icons/user.png"},{"revision":"1280df887f0e62362507d1d2838eec71","url":"icons/safari-pinned-tab.svg"},{"revision":"cc9cc708e9a0caacd09cd25f25c32ac3","url":"icons/ms-icon-144x144.png"},{"revision":"aab03ed9af399f7d146ff8a9c51ae96d","url":"icons/icon-512x512.png"},{"revision":"fe39b949477ecdc47cbd8eb4b84fb0ea","url":"icons/icon-384x384.png"},{"revision":"afabfd81700092d07d6dd1a472313aaf","url":"icons/icon-256x256.png"},{"revision":"7ce4b17cca36b21129d6575124962c6e","url":"icons/icon-192x192.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/icon-128x128.png"},{"revision":"367f65061b9581fa2846a490a642b1f6","url":"icons/favicon-96x96.png"},{"revision":"e5c43a798628015cc5709a04495734e3","url":"icons/favicon-32x32.png"},{"revision":"46e80c945a6991b54b573905e47c2c4a","url":"icons/favicon-16x16.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/favicon-128x128.png"},{"revision":"121f96f3c9e71537cfb3078a78b4978d","url":"icons/apple-launch-828x1792.png"},{"revision":"495d3004f238f1cb3c8cdf759e95d9d0","url":"icons/apple-launch-750x1334.png"},{"revision":"c092d59e226573b1742f0e3f44014521","url":"icons/apple-launch-2048x2732.png"},{"revision":"5d87d86da198249158de50e52331d7de","url":"icons/apple-launch-1668x2388.png"},{"revision":"e514179c99fd26b7de6e02382cfecda0","url":"icons/apple-launch-1668x2224.png"},{"revision":"7ff54e1750aebaa29beedf5abeeccad5","url":"icons/apple-launch-1620x2160.png"},{"revision":"3cae7d354552572d14cfd53a9393ded5","url":"icons/apple-launch-1536x2048.png"},{"revision":"3051e3ead28e5bd48377b24b6fcecf2c","url":"icons/apple-launch-1290x2796.png"},{"revision":"21128a0bf6a4cfaf634d6ef8b5b142e1","url":"icons/apple-launch-1284x2778.png"},{"revision":"b3bfd03718947f8eeca5fee0467d3a25","url":"icons/apple-launch-1242x2688.png"},{"revision":"8f4e03c150d73b3d937be52937d4aad8","url":"icons/apple-launch-1242x2208.png"},{"revision":"b2a5d799798b2e7f4b06d428069e3b35","url":"icons/apple-launch-1179x2556.png"},{"revision":"92c201082d1000ec01e0af9fa2c1f002","url":"icons/apple-launch-1170x2532.png"},{"revision":"a650246dd488b11d81a130057b740a22","url":"icons/apple-launch-1125x2436.png"},{"revision":"d79610b2ac314df70e3554b1dbc4fcee","url":"icons/apple-launch-1080x2340.png"},{"revision":"cca2ffedcdeae214720aefe89e9fdcbe","url":"icons/apple-icon-180x180.png"},{"revision":"01ffc5e4414a34c50f65e1bf6d7ca7a3","url":"icons/apple-icon-167x167.png"},{"revision":"f7dd465713c1240865bb7b70370406c2","url":"icons/apple-icon-152x152.png"},{"revision":"9867a3422e5addc595886168208cc592","url":"icons/apple-icon-120x120.png"},{"revision":"0411c0e5da61b3b3e590b1715898e5ca","url":"icons/Contents.json"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"hinos/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"forms/view/index.html"},{"revision":"4653029d2710ad5f7885bf5008c399d1","url":"forms/manutencao/index.html"},{"revision":"4653029d2710ad5f7885bf5008c399d1","url":"forms/levantamento_preventiva/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"forms/contato/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"forgot-password/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"eventos/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"evento/index.html"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"evento/solicitar/index.html"},{"revision":"e370f015e9f4a43acb8f6192de42d35c","url":"data/tags.json"},{"revision":"6b714752ddf9accc46258f481d2eb107","url":"data/tags-circulares.json"},{"revision":"e56e759e3d764edd9eaa00ca18130bd8","url":"data/santa-ceia.json"},{"revision":"0c67f062d6c248fbad406549c816ea19","url":"data/relatorio.json"},{"revision":"416ef7202529463a618e35c6f3d32152","url":"data/ministerio.json"},{"revision":"196008493bb75371cbea968b2332aa9a","url":"data/metadata.json"},{"revision":"d15b4a22b3cb4b091954c2788282c3f1","url":"data/data.json"},{"revision":"2d26e8fef7af9ef853c53aec2c3ebf55","url":"agenda/index.html"},{"revision":"9ed7ec104de7271694ff0f056c2d5bdb","url":"_nuxt/yIkZ6Ctg.js"},{"revision":"67c8eaa103feb7a817fb3b183cb49d2b","url":"_nuxt/ws5mkWmG.js"},{"revision":"e63755708115972acfd3c882b6e9bcd6","url":"_nuxt/view.toBhRDQR.css"},{"revision":"e8759f7c10429bf646edf1d2e87c77cc","url":"_nuxt/useHolidays.B8Sq-yr5.css"},{"revision":"6774117e9e16c7c63ef71caa1deb941f","url":"_nuxt/sugestoes.worker-CKYHu7_E.js"},{"revision":"9156f2a948e1809a88cbca87d5708993","url":"_nuxt/solicitar.PsSwqUop.css"},{"revision":"740fbad8247ee51d5542cc33a1a675c8","url":"_nuxt/sobre.CTp3FTow.css"},{"revision":"1241bb1feb900287ccb14310328a22c3","url":"_nuxt/settings.BXvx61R5.css"},{"revision":"a784c03c378790004948dbf2002e5f91","url":"_nuxt/servicos.DXKw4MpX.css"},{"revision":"599a523655d600a568e646c72796e230","url":"_nuxt/santa-ceia.Cz2Kh_Cy.css"},{"revision":"ced934964a92d837799d44e51ef0d1d1","url":"_nuxt/relatorio.7Jo9KL7s.css"},{"revision":"e0f0fcc3312488d67827911f167ee879","url":"_nuxt/records.ChBP0RMG.css"},{"revision":"cd1f65b7d6f91f285f0e26c102f2cc75","url":"_nuxt/recentes.DaK8ctL5.css"},{"revision":"4fb95e71e24b52cf1ae7ad166c4020a5","url":"_nuxt/perfil.C1TwmE74.css"},{"revision":"a5b09d7f47ad3b3a3ac45b400c78ece7","url":"_nuxt/pages.CIZmiFH8.css"},{"revision":"97b7aa02d71cc6c541504ea10e1fee7f","url":"_nuxt/pages.3nj7Z6-3.css"},{"revision":"a86f547890ba57b50319267b1e1ad695","url":"_nuxt/ny_ufJJG.js"},{"revision":"40c2a0c90612ca71f55611a290899a6b","url":"_nuxt/noscroll.DrWb4tOw.css"},{"revision":"aa61533f2a29387ba2341e2cba4b3ae4","url":"_nuxt/navegar.CcnZmLym.css"},{"revision":"1c61a5ef383b834365b4aafaf0f9f824","url":"_nuxt/nDvbw0Ts.js"},{"revision":"38b7f0b38a102e1b524086132952642c","url":"_nuxt/menu.B8Zv1MPp.css"},{"revision":"59154c4971da99157c72bc6bee67f55e","url":"_nuxt/manutencao.DIm-6Bk8.css"},{"revision":"1fc72e7ddbdc77a1a8624e6564ca2c39","url":"_nuxt/login.DA28MLwc.css"},{"revision":"dd63455bdd339503260917876ec47f97","url":"_nuxt/lista.Dt-AaVv_.css"},{"revision":"2996e58afd2099d18d1e0a222ca605a1","url":"_nuxt/levantamento_preventiva.D-3OeP-V.css"},{"revision":"3cac10f0f8155d0af3dc66162c4569c8","url":"_nuxt/leads.DP3_A8en.css"},{"revision":"70b1c8b576c234d52bdf3955a6c6296d","url":"_nuxt/landscape.BFEAchZd.css"},{"revision":"026e0d7acf2202a5c7f8513a3e690acc","url":"_nuxt/hinos.C01wgp59.css"},{"revision":"e1d580bc8c87679d55b0a1561835430f","url":"_nuxt/form.D8ztOVBm.css"},{"revision":"f5dadf1831c6c13c1ed5a6d0d6130ea7","url":"_nuxt/forgot-password.yKKeIOCk.css"},{"revision":"70a4a317a8b6dc6838f45970f408e899","url":"_nuxt/eventos._9-_PhVG.css"},{"revision":"dc50c8c849d6e5fbc035a88d4cf648fb","url":"_nuxt/evento.DTYwDAF5.css"},{"revision":"27db652686bbd2c7cec769d595d20eb0","url":"_nuxt/entry.7OCxrzsM.css"},{"revision":"32ffe1105ba20a006f25ddb634aef125","url":"_nuxt/eVTPJV_P.js"},{"revision":"44ecf398c8451f4823357944ac745851","url":"_nuxt/default.BllfGIqY.css"},{"revision":"21020c6731230f49ddff814c56363f03","url":"_nuxt/contato.B1VRy11C.css"},{"revision":"be68a8afc953d570ca900b2bef05db73","url":"_nuxt/clear.Cj1UNC5S.css"},{"revision":"41165c69f416d8c3491f9940d3c10cca","url":"_nuxt/calendar.Dj50cK5o.css"},{"revision":"6d71de27f92ccb41bfe2d69f21c2f9d8","url":"_nuxt/calendar-print.Dk_kPAR7.css"},{"revision":"a23290058c789b908cd29e28493a2627","url":"_nuxt/ampla.BdiKVozZ.css"},{"revision":"aaf83e03eba19fa468d28585ca0000a0","url":"_nuxt/agenda.CduTZFRL.css"},{"revision":"72e60435a89d7c3d5b87d91d81927d6e","url":"_nuxt/_id_.gbDZG_pL.css"},{"revision":"187b2225592bb7c2d27082bdf3767305","url":"_nuxt/_id_.Zb13Lnmn.css"},{"revision":"d188eb25b3e47c42bc49576a18a91ec2","url":"_nuxt/XfA9GBDZ.js"},{"revision":"265ed4d21f21ef41c522dbb746881052","url":"_nuxt/LoadingSpinner.B8lNEaQd.css"},{"revision":"24c0e7e8b825f23622db0187237b760f","url":"_nuxt/LHLkgjJi.js"},{"revision":"3735f1e31cd811d7bd5b074a97a40b66","url":"_nuxt/HrRlH51j.js"},{"revision":"e05eea783f004e3c07c39ff063465cb4","url":"_nuxt/GT1SVizz.js"},{"revision":"87ab7d9df14b4bc3c441f57972e8851d","url":"_nuxt/F8O4FAAA.js"},{"revision":"5051d284b9d9f031d2b263106e859d04","url":"_nuxt/Dy0y5SpE.js"},{"revision":"4995212a464d3375f3c85253b8d0970b","url":"_nuxt/DwXA6Her.js"},{"revision":"50b8513da3985f1778646edca669482f","url":"_nuxt/Dq59tAbE.js"},{"revision":"b5b904f7f75af2c5fc3f5fc1a06d1216","url":"_nuxt/DmVjW_WD.js"},{"revision":"6e2baf709fd5436745f1b39c07bc6754","url":"_nuxt/Dlq4tOQN.js"},{"revision":"5be1a7fe8131eec9dd243ed6542273ae","url":"_nuxt/DlAtUKEF.js"},{"revision":"feaff9f9c2a6d4b1fb297f8d1027f8ad","url":"_nuxt/DkjwD6wP.js"},{"revision":"f876c69f1d33f6b5804888c3b4faac24","url":"_nuxt/DVnPugl3.js"},{"revision":"74e2243f40a06df66d394375a31589c1","url":"_nuxt/DR1giVHf.js"},{"revision":"2bbd8efc458f036368082f21af5e8a37","url":"_nuxt/DQtNpHj3.js"},{"revision":"9fda7e3d1495f18e8038bc8c390874a8","url":"_nuxt/DQ5JCjeP.js"},{"revision":"afca3a257942934cd5f879c0e9470dad","url":"_nuxt/DKOmIpmh.js"},{"revision":"c7cd33dd6150e39bf2e6ffa6d848d206","url":"_nuxt/D1s4F8vb.js"},{"revision":"6e0098aca43b9d7c89cbe8fd3ee40c13","url":"_nuxt/D0Dr7phT.js"},{"revision":"a158f2454dd067aae4539c544682d83f","url":"_nuxt/D-cCQ9yO.js"},{"revision":"115e5892f0e2cee3bf113ca756fefd91","url":"_nuxt/CrwxRPde.js"},{"revision":"a251f50d871ddbafa605853990270f87","url":"_nuxt/CqLuRxYS.js"},{"revision":"c2edf0c17d6637f86b714189f7816389","url":"_nuxt/ClcLlXTJ.js"},{"revision":"08e7ccfe2ffd8a7c2e2e401e83d6eb75","url":"_nuxt/Cirmztq9.js"},{"revision":"b782d0f88fe5acf93ed1748f1bf58eaa","url":"_nuxt/CifBrItV.js"},{"revision":"ecb2555fa4a2185b2e81f8717e4616a2","url":"_nuxt/CbRGJSZD.js"},{"revision":"4109200b1dd414798f584d74bf7f6608","url":"_nuxt/CUkQ9Gxn.js"},{"revision":"dbc8fb3a50f8b847873a860ef817be1b","url":"_nuxt/CT5W9RAk.js"},{"revision":"79fdf782c900c902243ccf335311dd66","url":"_nuxt/CQVYO5Mu.js"},{"revision":"f4b1a42f0c5e3ca15949ace07faadd0c","url":"_nuxt/CJ4yeYqe.js"},{"revision":"1ffb9151c779093c37b95f9662c3057f","url":"_nuxt/C41ocrDW.js"},{"revision":"7b5c961d88fdbc75ea99f1b5b1fe7c0b","url":"_nuxt/C3Y3o1jE.js"},{"revision":"8727c0920e7f16d59f6c9ee390565502","url":"_nuxt/C0bqpf0Q.js"},{"revision":"99ffcb99088e6f4f87606749df7f3018","url":"_nuxt/BznC4BRM.js"},{"revision":"e87b78fcf70adbb0c7241afc6708a885","url":"_nuxt/Buc8R8sU.js"},{"revision":"2de6713160eeaacaf94d9c28e6b91d18","url":"_nuxt/BZlHFjsJ.js"},{"revision":"0d5b22dffc80b410904e02bd556b6205","url":"_nuxt/BWKJoOyK.js"},{"revision":"f597e1d1a32e00851ea34ac94b40bdb1","url":"_nuxt/BVuurahR.js"},{"revision":"fd3a6c7d2103bc334c5e605679a0e3f0","url":"_nuxt/BOYugPT-.js"},{"revision":"39d3cf5ff5d1f701f7bfab6155703824","url":"_nuxt/BIUFI1c7.js"},{"revision":"5e433596bf79eeaedf40a194450b37b6","url":"_nuxt/BI04Ikza.js"},{"revision":"d02e63dff41553e3d272e48744bc2376","url":"_nuxt/B5iIfEzC.js"},{"revision":"736ad5835247aac370fb9a14e030a966","url":"_nuxt/B5bbha6f.js"},{"revision":"67edc2975d6a271662c2c215d6432d2a","url":"_nuxt/B1PYm3FA.js"},{"revision":"924d6b5d44a0cd1e41a3f5b6f89d4451","url":"_nuxt/26lxZt7L.js"},{"revision":"20b3b481ea51d1f12dbf1fc8738facfa","url":"_nuxt/builds/latest.json"},{"revision":"78f95bd8efeab1ecc19b7217a6beb76a","url":"_nuxt/builds/meta/4061e093-ab9e-40a4-ac81-7141791debd4.json"},{"revision":"5bf1f0e108240407c21b4b20256b9444","url":"500/index.html"},{"revision":"5bf1f0e108240407c21b4b20256b9444","url":"404/index.html"},{"revision":"40c4e17838b9a83567bdafa5ec38ead1","url":"200/index.html"}] || []);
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
