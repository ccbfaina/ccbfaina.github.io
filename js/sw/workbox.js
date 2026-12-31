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
      workbox.precaching.precacheAndRoute([{"revision":"cfff77eb2fb48abada7cd6fc0e904e07","url":"service-worker.js"},{"revision":"46041b0767d24770a77cca3ada6b1311","url":"manifest.webmanifest"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"index.html"},{"revision":"fe3fb4ba1af11bd08db69b42559eb245","url":"firebase-messaging-sw.js"},{"revision":"27b89616efd846aa579b3b5734343c8f","url":"favicon.ico"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"404.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"200.html"},{"revision":"ef1cc4bd9c54dcd9f743e0829d4d5592","url":"sugestoes/regional.json"},{"revision":"aa24647b96f02d6d689599e6799034a4","url":"sugestoes/nomes.json"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"sobre/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"settings/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"servicos/index.html"},{"revision":"22203dd79381b922a8453fd9003822a8","url":"screenshots/mobile.png"},{"revision":"5dd1ef12b5306cb6eb2a34b21a34ce23","url":"screenshots/desktop.png"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"santa-ceia/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"relatorio/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"records/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"recentes/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"perfil/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"pages/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"navegar/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"login/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"lista/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"lista/edit/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"lista/calendar-print/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"lista/calendar/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"leads/index.html"},{"revision":"f7863cc8fdd5df3fc7c88664e5f22773","url":"js/sw/utils.js"},{"revision":"03aa2fc3692eb28110c26a7a2448f517","url":"js/sw/logger.js"},{"revision":"dbb3e8573b59e2c645501148585fe8bd","url":"js/sw/firebase.js"},{"revision":"2cc32c31d1de207c4268a72a2198311e","url":"js/sw/database.js"},{"revision":"214a77fa9f007dd0d4652ee8e268ad73","url":"js/sw/client-manager.js"},{"revision":"2808538d6ebb922a6fff3e7e8c357541","url":"js/sw/vendor/dexie.js"},{"revision":"c2eba1515364b627c4f3d5eb6a4bee5b","url":"js/sw/vendor/workbox/workbox-sw.js"},{"revision":"d72bef0e706a8b25012dfa8aa1e4dfff","url":"js/sw/vendor/workbox/workbox-strategies.prod.js"},{"revision":"90d3aeeedbf6f25853c480d92bc51839","url":"js/sw/vendor/workbox/workbox-routing.prod.js"},{"revision":"24c50c33b7c66d7152d4ebae0ac8bd31","url":"js/sw/vendor/workbox/workbox-precaching.prod.js"},{"revision":"2c14e6d1a14b7b1db30586e38ff7a7ae","url":"js/sw/vendor/workbox/workbox-navigation-preload.prod.js"},{"revision":"0e7ae639b709c2e7c22abb64c359f85c","url":"js/sw/vendor/workbox/workbox-expiration.prod.js"},{"revision":"7d66f77f1d0ff9348205a245c75cc6e3","url":"js/sw/vendor/workbox/workbox-core.prod.js"},{"revision":"c1164a2c6ee0dbe4099f435a008a7d00","url":"js/sw/vendor/workbox/workbox-cacheable-response.prod.js"},{"revision":"e640131b6725841102014e560e21d647","url":"js/sw/vendor/firebase/firebase-messaging-compat.js"},{"revision":"c9a629d733922bfe5a271fb7442e7d2d","url":"js/sw/vendor/firebase/firebase-app-compat.js"},{"revision":"d78f8eab7b18b38fba494719de4804db","url":"img/logo-ccb-light.png"},{"revision":"e9e4b7922d30b56a6abe7a18d2f8af48","url":"icons/user.png"},{"revision":"1280df887f0e62362507d1d2838eec71","url":"icons/safari-pinned-tab.svg"},{"revision":"cc9cc708e9a0caacd09cd25f25c32ac3","url":"icons/ms-icon-144x144.png"},{"revision":"aab03ed9af399f7d146ff8a9c51ae96d","url":"icons/icon-512x512.png"},{"revision":"fe39b949477ecdc47cbd8eb4b84fb0ea","url":"icons/icon-384x384.png"},{"revision":"afabfd81700092d07d6dd1a472313aaf","url":"icons/icon-256x256.png"},{"revision":"7ce4b17cca36b21129d6575124962c6e","url":"icons/icon-192x192.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/icon-128x128.png"},{"revision":"367f65061b9581fa2846a490a642b1f6","url":"icons/favicon-96x96.png"},{"revision":"e5c43a798628015cc5709a04495734e3","url":"icons/favicon-32x32.png"},{"revision":"46e80c945a6991b54b573905e47c2c4a","url":"icons/favicon-16x16.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/favicon-128x128.png"},{"revision":"121f96f3c9e71537cfb3078a78b4978d","url":"icons/apple-launch-828x1792.png"},{"revision":"495d3004f238f1cb3c8cdf759e95d9d0","url":"icons/apple-launch-750x1334.png"},{"revision":"c092d59e226573b1742f0e3f44014521","url":"icons/apple-launch-2048x2732.png"},{"revision":"5d87d86da198249158de50e52331d7de","url":"icons/apple-launch-1668x2388.png"},{"revision":"e514179c99fd26b7de6e02382cfecda0","url":"icons/apple-launch-1668x2224.png"},{"revision":"7ff54e1750aebaa29beedf5abeeccad5","url":"icons/apple-launch-1620x2160.png"},{"revision":"3cae7d354552572d14cfd53a9393ded5","url":"icons/apple-launch-1536x2048.png"},{"revision":"3051e3ead28e5bd48377b24b6fcecf2c","url":"icons/apple-launch-1290x2796.png"},{"revision":"21128a0bf6a4cfaf634d6ef8b5b142e1","url":"icons/apple-launch-1284x2778.png"},{"revision":"b3bfd03718947f8eeca5fee0467d3a25","url":"icons/apple-launch-1242x2688.png"},{"revision":"8f4e03c150d73b3d937be52937d4aad8","url":"icons/apple-launch-1242x2208.png"},{"revision":"b2a5d799798b2e7f4b06d428069e3b35","url":"icons/apple-launch-1179x2556.png"},{"revision":"92c201082d1000ec01e0af9fa2c1f002","url":"icons/apple-launch-1170x2532.png"},{"revision":"a650246dd488b11d81a130057b740a22","url":"icons/apple-launch-1125x2436.png"},{"revision":"d79610b2ac314df70e3554b1dbc4fcee","url":"icons/apple-launch-1080x2340.png"},{"revision":"cca2ffedcdeae214720aefe89e9fdcbe","url":"icons/apple-icon-180x180.png"},{"revision":"01ffc5e4414a34c50f65e1bf6d7ca7a3","url":"icons/apple-icon-167x167.png"},{"revision":"f7dd465713c1240865bb7b70370406c2","url":"icons/apple-icon-152x152.png"},{"revision":"9867a3422e5addc595886168208cc592","url":"icons/apple-icon-120x120.png"},{"revision":"0411c0e5da61b3b3e590b1715898e5ca","url":"icons/Contents.json"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"hinos/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"forms/view/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"forms/manutencao/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"forms/levantamento_preventiva/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"forms/contato/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"forgot-password/index.html"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"eventos/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"evento/index.html"},{"revision":"7ff92904c02b0c548c8e7097d04e6406","url":"evento/solicitar/index.html"},{"revision":"e370f015e9f4a43acb8f6192de42d35c","url":"data/tags.json"},{"revision":"6b714752ddf9accc46258f481d2eb107","url":"data/tags-circulares.json"},{"revision":"e56e759e3d764edd9eaa00ca18130bd8","url":"data/santa-ceia.json"},{"revision":"0c67f062d6c248fbad406549c816ea19","url":"data/relatorio.json"},{"revision":"416ef7202529463a618e35c6f3d32152","url":"data/ministerio.json"},{"revision":"196008493bb75371cbea968b2332aa9a","url":"data/metadata.json"},{"revision":"40dca428d551e9011732b6052391eda5","url":"data/data.json"},{"revision":"b71961081d7688a3adbcda79b9c54d7b","url":"agenda/index.html"},{"revision":"e63755708115972acfd3c882b6e9bcd6","url":"_nuxt/view.toBhRDQR.css"},{"revision":"6774117e9e16c7c63ef71caa1deb941f","url":"_nuxt/sugestoes.worker-CKYHu7_E.js"},{"revision":"9156f2a948e1809a88cbca87d5708993","url":"_nuxt/solicitar.PsSwqUop.css"},{"revision":"740fbad8247ee51d5542cc33a1a675c8","url":"_nuxt/sobre.CTp3FTow.css"},{"revision":"1241bb1feb900287ccb14310328a22c3","url":"_nuxt/settings.BXvx61R5.css"},{"revision":"a784c03c378790004948dbf2002e5f91","url":"_nuxt/servicos.DXKw4MpX.css"},{"revision":"599a523655d600a568e646c72796e230","url":"_nuxt/santa-ceia.Cz2Kh_Cy.css"},{"revision":"e3e67fd7e236ebb3083809f5aab06a20","url":"_nuxt/s3xrD4u2.js"},{"revision":"ced934964a92d837799d44e51ef0d1d1","url":"_nuxt/relatorio.7Jo9KL7s.css"},{"revision":"e0f0fcc3312488d67827911f167ee879","url":"_nuxt/records.ChBP0RMG.css"},{"revision":"cd1f65b7d6f91f285f0e26c102f2cc75","url":"_nuxt/recentes.DaK8ctL5.css"},{"revision":"e779ec297bb281934f4919386387503e","url":"_nuxt/periodo-ano.DLaIZpX2.css"},{"revision":"4fb95e71e24b52cf1ae7ad166c4020a5","url":"_nuxt/perfil.C1TwmE74.css"},{"revision":"a5b09d7f47ad3b3a3ac45b400c78ece7","url":"_nuxt/pages.CIZmiFH8.css"},{"revision":"97b7aa02d71cc6c541504ea10e1fee7f","url":"_nuxt/pages.3nj7Z6-3.css"},{"revision":"eca04524248ba8b0a16db7747d7e8960","url":"_nuxt/ohFBzxOt.js"},{"revision":"a86f547890ba57b50319267b1e1ad695","url":"_nuxt/ny_ufJJG.js"},{"revision":"40c2a0c90612ca71f55611a290899a6b","url":"_nuxt/noscroll.DrWb4tOw.css"},{"revision":"7b6e99060890783b8bc1196c62905419","url":"_nuxt/nlHu8Ri3.js"},{"revision":"aa61533f2a29387ba2341e2cba4b3ae4","url":"_nuxt/navegar.CcnZmLym.css"},{"revision":"38b7f0b38a102e1b524086132952642c","url":"_nuxt/menu.B8Zv1MPp.css"},{"revision":"59154c4971da99157c72bc6bee67f55e","url":"_nuxt/manutencao.DIm-6Bk8.css"},{"revision":"1fc72e7ddbdc77a1a8624e6564ca2c39","url":"_nuxt/login.DA28MLwc.css"},{"revision":"dd63455bdd339503260917876ec47f97","url":"_nuxt/lista.Dt-AaVv_.css"},{"revision":"1f7aa75f72c4afe260764ece9408d9c3","url":"_nuxt/lfI7U3tx.js"},{"revision":"2996e58afd2099d18d1e0a222ca605a1","url":"_nuxt/levantamento_preventiva.D-3OeP-V.css"},{"revision":"3cac10f0f8155d0af3dc66162c4569c8","url":"_nuxt/leads.DP3_A8en.css"},{"revision":"70b1c8b576c234d52bdf3955a6c6296d","url":"_nuxt/landscape.BFEAchZd.css"},{"revision":"026e0d7acf2202a5c7f8513a3e690acc","url":"_nuxt/hinos.C01wgp59.css"},{"revision":"e1d580bc8c87679d55b0a1561835430f","url":"_nuxt/form.D8ztOVBm.css"},{"revision":"f5dadf1831c6c13c1ed5a6d0d6130ea7","url":"_nuxt/forgot-password.yKKeIOCk.css"},{"revision":"70a4a317a8b6dc6838f45970f408e899","url":"_nuxt/eventos._9-_PhVG.css"},{"revision":"dc50c8c849d6e5fbc035a88d4cf648fb","url":"_nuxt/evento.DTYwDAF5.css"},{"revision":"27db652686bbd2c7cec769d595d20eb0","url":"_nuxt/entry.7OCxrzsM.css"},{"revision":"44ecf398c8451f4823357944ac745851","url":"_nuxt/default.BllfGIqY.css"},{"revision":"855758ea86b9f4cb236fd2b9fdf25fb9","url":"_nuxt/dHgRKMIa.js"},{"revision":"21020c6731230f49ddff814c56363f03","url":"_nuxt/contato.B1VRy11C.css"},{"revision":"be68a8afc953d570ca900b2bef05db73","url":"_nuxt/clear.Cj1UNC5S.css"},{"revision":"9fcdd9a1cb666fe9dc8c36f94459d7bd","url":"_nuxt/calendar.DrlPem5i.css"},{"revision":"a23290058c789b908cd29e28493a2627","url":"_nuxt/ampla.BdiKVozZ.css"},{"revision":"aaf83e03eba19fa468d28585ca0000a0","url":"_nuxt/agenda.CduTZFRL.css"},{"revision":"72e60435a89d7c3d5b87d91d81927d6e","url":"_nuxt/_id_.gbDZG_pL.css"},{"revision":"187b2225592bb7c2d27082bdf3767305","url":"_nuxt/_id_.Zb13Lnmn.css"},{"revision":"a089ffbbeb28a79c2a545c457dec54b1","url":"_nuxt/XkmfXy8S.js"},{"revision":"b13858c8d7792bd1c336ae44221c71a8","url":"_nuxt/XY_b3TNA.js"},{"revision":"be1ca378ca07a0d2faf529511c41a471","url":"_nuxt/OZFOC0My.js"},{"revision":"265ed4d21f21ef41c522dbb746881052","url":"_nuxt/LoadingSpinner.B8lNEaQd.css"},{"revision":"4262d0b48bebab33d7ceb08996cff645","url":"_nuxt/Dyia132L.js"},{"revision":"6e2baf709fd5436745f1b39c07bc6754","url":"_nuxt/Dlq4tOQN.js"},{"revision":"aca39e1a2dcf2ac438faac88d73f2235","url":"_nuxt/DfnjyzTQ.js"},{"revision":"fa51de5dbd87108301e868b1dd4c2ce5","url":"_nuxt/DfN0VA0b.js"},{"revision":"85d61a6a3ca448543c319b769fdb33a2","url":"_nuxt/DZs987Q7.js"},{"revision":"545fbc867c5ebcdf7750fab71b07e7e5","url":"_nuxt/DWgTYf15.js"},{"revision":"5cf2e716e7d01d74e335b3e9ee081a19","url":"_nuxt/DQXGUNP6.js"},{"revision":"f967e92e7e384635ca87b5087238f202","url":"_nuxt/DO9tMl3v.js"},{"revision":"3968a8cc6da44b1c314c79e59da684d1","url":"_nuxt/DIsebbmZ.js"},{"revision":"8013a3355354716dd0185b5ade2b0af6","url":"_nuxt/D8uaLyCb.js"},{"revision":"6e0098aca43b9d7c89cbe8fd3ee40c13","url":"_nuxt/D0Dr7phT.js"},{"revision":"8aed853ceb3b3e6b135bf9c013548370","url":"_nuxt/CjIEFyT5.js"},{"revision":"126ca43c8da5fac2c2af720cb1f360b3","url":"_nuxt/CfC-PfDh.js"},{"revision":"a5574a8643246db3d2592d591b62572d","url":"_nuxt/CSQKXLGY.js"},{"revision":"7a0cd0e2548d0dd157e975f9ab24bd73","url":"_nuxt/CS8rC-1Y.js"},{"revision":"ef72f611f56f88a3f638ebf31507a0dc","url":"_nuxt/CRIzSlqY.js"},{"revision":"9e5f9ffee50a96a6bcd009bc6b5059fe","url":"_nuxt/CNrTfKNu.js"},{"revision":"80146487316347fb2b6b4d5253bd189b","url":"_nuxt/CNelw4c2.js"},{"revision":"c8662a5cc7a2b7f14d8aaa9534a76589","url":"_nuxt/CLkLYO3B.js"},{"revision":"de78a6a9cd0a749eab11cfba45657a7e","url":"_nuxt/CINl_lVS.js"},{"revision":"6f8cf78e50c5c62374806c95b138a5f9","url":"_nuxt/CEtFQV9r.js"},{"revision":"3a624f8502c950d1a1fc3eace43e35e9","url":"_nuxt/CDwq3Pj1.js"},{"revision":"92b38cebed0f4ecb04898e8bedd5bd68","url":"_nuxt/C3AaIsG5.js"},{"revision":"fddd5d8596eba3d4d8b057796708c5c1","url":"_nuxt/C2Z-SJ6Q.js"},{"revision":"3dc3fa5d68643c63a1033c50538f4d6b","url":"_nuxt/C1rUmLNT.js"},{"revision":"a26848aa4652d5afaa34cee728b7e2fe","url":"_nuxt/BtJBkQmu.js"},{"revision":"84c504dd6633561de097b414398916aa","url":"_nuxt/BmbKHk7R.js"},{"revision":"9d4a9a70082b326dd3357e0176e6c116","url":"_nuxt/BjQHzYCX.js"},{"revision":"69c83708f571bb9cfada6a41eb9d56b3","url":"_nuxt/BiGhkFlU.js"},{"revision":"cc4df1d5299d510bda847302d227b3a8","url":"_nuxt/BfdtVkXk.js"},{"revision":"2f05af9f8666ab50224a1cc3fd6a361e","url":"_nuxt/Beq08S_Q.js"},{"revision":"dee9e2cf0f7837fd0d04b74e2d5aefa8","url":"_nuxt/Bc68tiFt.js"},{"revision":"6b6493b4b78889b9d63880ca2d833b65","url":"_nuxt/B_XUScAj.js"},{"revision":"24ad8adf213f6ded9dc35ec225554261","url":"_nuxt/BZzt3462.js"},{"revision":"3a394700ed5ae4032f039a23ad210c6a","url":"_nuxt/BMyI0QX6.js"},{"revision":"8ee1d14cdcc1c09a842c83e3334dd4c0","url":"_nuxt/BL03QVaL.js"},{"revision":"99651c7e8342ec92777f97ec419b433d","url":"_nuxt/BGLEIt55.js"},{"revision":"a0c2a3cd5b855611ef303d15824e61ca","url":"_nuxt/BCNuPZHT.js"},{"revision":"fb7e0257f2cad18a2f1b240632fccaa9","url":"_nuxt/BAoP2eT5.js"},{"revision":"b511057108d2774daf94c38a27cd8ce5","url":"_nuxt/B7XARdW6.js"},{"revision":"02afc9c42754817c9a1f2ff29400a8d7","url":"_nuxt/B30lJkLP.js"},{"revision":"5cf84f780f0a3b05e65931113dea79bc","url":"_nuxt/B-1D_Wkh.js"},{"revision":"3e0911e1e0eec2cb015318f2d1f1ef98","url":"_nuxt/builds/latest.json"},{"revision":"6d7f8923299e3ad1c1b014c1af77ae05","url":"_nuxt/builds/meta/857d2914-3541-4bb5-b1d8-dbf8bccfa0da.json"},{"revision":"655b3f2b1435e1e4eafb5bfe7365e176","url":"500/index.html"},{"revision":"655b3f2b1435e1e4eafb5bfe7365e176","url":"404/index.html"},{"revision":"655b3f2b1435e1e4eafb5bfe7365e176","url":"200/index.html"}] || []);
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
