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
      workbox.precaching.precacheAndRoute([{"revision":"cfff77eb2fb48abada7cd6fc0e904e07","url":"service-worker.js"},{"revision":"46041b0767d24770a77cca3ada6b1311","url":"manifest.webmanifest"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"index.html"},{"revision":"fe3fb4ba1af11bd08db69b42559eb245","url":"firebase-messaging-sw.js"},{"revision":"27b89616efd846aa579b3b5734343c8f","url":"favicon.ico"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"404.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"200.html"},{"revision":"ef1cc4bd9c54dcd9f743e0829d4d5592","url":"sugestoes/regional.json"},{"revision":"aa24647b96f02d6d689599e6799034a4","url":"sugestoes/nomes.json"},{"revision":"0fe378ad3b2faa6972e130bcd35585d7","url":"sobre/index.html"},{"revision":"d21b80aa879f7512dbb35b3b1da687fd","url":"settings/index.html"},{"revision":"d21b80aa879f7512dbb35b3b1da687fd","url":"servicos/index.html"},{"revision":"22203dd79381b922a8453fd9003822a8","url":"screenshots/mobile.png"},{"revision":"5dd1ef12b5306cb6eb2a34b21a34ce23","url":"screenshots/desktop.png"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"santa-ceia/index.html"},{"revision":"d21b80aa879f7512dbb35b3b1da687fd","url":"relatorio/index.html"},{"revision":"d21b80aa879f7512dbb35b3b1da687fd","url":"records/index.html"},{"revision":"d21b80aa879f7512dbb35b3b1da687fd","url":"recentes/index.html"},{"revision":"d21b80aa879f7512dbb35b3b1da687fd","url":"perfil/index.html"},{"revision":"0fe378ad3b2faa6972e130bcd35585d7","url":"pages/index.html"},{"revision":"d21b80aa879f7512dbb35b3b1da687fd","url":"navegar/index.html"},{"revision":"0fe378ad3b2faa6972e130bcd35585d7","url":"login/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"lista/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"lista/edit/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"lista/calendar-print/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"lista/calendar/index.html"},{"revision":"0fe378ad3b2faa6972e130bcd35585d7","url":"leads/index.html"},{"revision":"f7863cc8fdd5df3fc7c88664e5f22773","url":"js/sw/utils.js"},{"revision":"03aa2fc3692eb28110c26a7a2448f517","url":"js/sw/logger.js"},{"revision":"dbb3e8573b59e2c645501148585fe8bd","url":"js/sw/firebase.js"},{"revision":"2cc32c31d1de207c4268a72a2198311e","url":"js/sw/database.js"},{"revision":"214a77fa9f007dd0d4652ee8e268ad73","url":"js/sw/client-manager.js"},{"revision":"2808538d6ebb922a6fff3e7e8c357541","url":"js/sw/vendor/dexie.js"},{"revision":"c2eba1515364b627c4f3d5eb6a4bee5b","url":"js/sw/vendor/workbox/workbox-sw.js"},{"revision":"d72bef0e706a8b25012dfa8aa1e4dfff","url":"js/sw/vendor/workbox/workbox-strategies.prod.js"},{"revision":"90d3aeeedbf6f25853c480d92bc51839","url":"js/sw/vendor/workbox/workbox-routing.prod.js"},{"revision":"24c50c33b7c66d7152d4ebae0ac8bd31","url":"js/sw/vendor/workbox/workbox-precaching.prod.js"},{"revision":"2c14e6d1a14b7b1db30586e38ff7a7ae","url":"js/sw/vendor/workbox/workbox-navigation-preload.prod.js"},{"revision":"0e7ae639b709c2e7c22abb64c359f85c","url":"js/sw/vendor/workbox/workbox-expiration.prod.js"},{"revision":"7d66f77f1d0ff9348205a245c75cc6e3","url":"js/sw/vendor/workbox/workbox-core.prod.js"},{"revision":"c1164a2c6ee0dbe4099f435a008a7d00","url":"js/sw/vendor/workbox/workbox-cacheable-response.prod.js"},{"revision":"e640131b6725841102014e560e21d647","url":"js/sw/vendor/firebase/firebase-messaging-compat.js"},{"revision":"c9a629d733922bfe5a271fb7442e7d2d","url":"js/sw/vendor/firebase/firebase-app-compat.js"},{"revision":"d78f8eab7b18b38fba494719de4804db","url":"img/logo-ccb-light.png"},{"revision":"e9e4b7922d30b56a6abe7a18d2f8af48","url":"icons/user.png"},{"revision":"1280df887f0e62362507d1d2838eec71","url":"icons/safari-pinned-tab.svg"},{"revision":"cc9cc708e9a0caacd09cd25f25c32ac3","url":"icons/ms-icon-144x144.png"},{"revision":"aab03ed9af399f7d146ff8a9c51ae96d","url":"icons/icon-512x512.png"},{"revision":"fe39b949477ecdc47cbd8eb4b84fb0ea","url":"icons/icon-384x384.png"},{"revision":"afabfd81700092d07d6dd1a472313aaf","url":"icons/icon-256x256.png"},{"revision":"7ce4b17cca36b21129d6575124962c6e","url":"icons/icon-192x192.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/icon-128x128.png"},{"revision":"367f65061b9581fa2846a490a642b1f6","url":"icons/favicon-96x96.png"},{"revision":"e5c43a798628015cc5709a04495734e3","url":"icons/favicon-32x32.png"},{"revision":"46e80c945a6991b54b573905e47c2c4a","url":"icons/favicon-16x16.png"},{"revision":"39aec49812573de3df34a815a3c78bd2","url":"icons/favicon-128x128.png"},{"revision":"121f96f3c9e71537cfb3078a78b4978d","url":"icons/apple-launch-828x1792.png"},{"revision":"495d3004f238f1cb3c8cdf759e95d9d0","url":"icons/apple-launch-750x1334.png"},{"revision":"c092d59e226573b1742f0e3f44014521","url":"icons/apple-launch-2048x2732.png"},{"revision":"5d87d86da198249158de50e52331d7de","url":"icons/apple-launch-1668x2388.png"},{"revision":"e514179c99fd26b7de6e02382cfecda0","url":"icons/apple-launch-1668x2224.png"},{"revision":"7ff54e1750aebaa29beedf5abeeccad5","url":"icons/apple-launch-1620x2160.png"},{"revision":"3cae7d354552572d14cfd53a9393ded5","url":"icons/apple-launch-1536x2048.png"},{"revision":"3051e3ead28e5bd48377b24b6fcecf2c","url":"icons/apple-launch-1290x2796.png"},{"revision":"21128a0bf6a4cfaf634d6ef8b5b142e1","url":"icons/apple-launch-1284x2778.png"},{"revision":"b3bfd03718947f8eeca5fee0467d3a25","url":"icons/apple-launch-1242x2688.png"},{"revision":"8f4e03c150d73b3d937be52937d4aad8","url":"icons/apple-launch-1242x2208.png"},{"revision":"b2a5d799798b2e7f4b06d428069e3b35","url":"icons/apple-launch-1179x2556.png"},{"revision":"92c201082d1000ec01e0af9fa2c1f002","url":"icons/apple-launch-1170x2532.png"},{"revision":"a650246dd488b11d81a130057b740a22","url":"icons/apple-launch-1125x2436.png"},{"revision":"d79610b2ac314df70e3554b1dbc4fcee","url":"icons/apple-launch-1080x2340.png"},{"revision":"cca2ffedcdeae214720aefe89e9fdcbe","url":"icons/apple-icon-180x180.png"},{"revision":"01ffc5e4414a34c50f65e1bf6d7ca7a3","url":"icons/apple-icon-167x167.png"},{"revision":"f7dd465713c1240865bb7b70370406c2","url":"icons/apple-icon-152x152.png"},{"revision":"9867a3422e5addc595886168208cc592","url":"icons/apple-icon-120x120.png"},{"revision":"0411c0e5da61b3b3e590b1715898e5ca","url":"icons/Contents.json"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"hinos/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"forms/view/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"forms/manutencao/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"forms/levantamento_preventiva/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"forms/contato/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"forgot-password/index.html"},{"revision":"d21b80aa879f7512dbb35b3b1da687fd","url":"eventos/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"evento/index.html"},{"revision":"d11a839f67b015808a2d08909c9bf23e","url":"evento/solicitar/index.html"},{"revision":"5cafd7bb752521a507d7c87141a2900f","url":"data/tags.json"},{"revision":"6b714752ddf9accc46258f481d2eb107","url":"data/tags-circulares.json"},{"revision":"e56e759e3d764edd9eaa00ca18130bd8","url":"data/santa-ceia.json"},{"revision":"0c67f062d6c248fbad406549c816ea19","url":"data/relatorio.json"},{"revision":"416ef7202529463a618e35c6f3d32152","url":"data/ministerio.json"},{"revision":"196008493bb75371cbea968b2332aa9a","url":"data/metadata.json"},{"revision":"d15b4a22b3cb4b091954c2788282c3f1","url":"data/data.json"},{"revision":"d21b80aa879f7512dbb35b3b1da687fd","url":"agenda/index.html"},{"revision":"e63755708115972acfd3c882b6e9bcd6","url":"_nuxt/view.toBhRDQR.css"},{"revision":"743403653bfcccca453fcb039df24718","url":"_nuxt/useHolidays._FbjFjsv.css"},{"revision":"6774117e9e16c7c63ef71caa1deb941f","url":"_nuxt/sugestoes.worker-CKYHu7_E.js"},{"revision":"9156f2a948e1809a88cbca87d5708993","url":"_nuxt/solicitar.PsSwqUop.css"},{"revision":"740fbad8247ee51d5542cc33a1a675c8","url":"_nuxt/sobre.CTp3FTow.css"},{"revision":"1241bb1feb900287ccb14310328a22c3","url":"_nuxt/settings.BXvx61R5.css"},{"revision":"a784c03c378790004948dbf2002e5f91","url":"_nuxt/servicos.DXKw4MpX.css"},{"revision":"599a523655d600a568e646c72796e230","url":"_nuxt/santa-ceia.Cz2Kh_Cy.css"},{"revision":"aa1d5f065b15668c6f50f3698c0149d0","url":"_nuxt/s7pUnv9E.js"},{"revision":"ced934964a92d837799d44e51ef0d1d1","url":"_nuxt/relatorio.7Jo9KL7s.css"},{"revision":"e0f0fcc3312488d67827911f167ee879","url":"_nuxt/records.ChBP0RMG.css"},{"revision":"cd1f65b7d6f91f285f0e26c102f2cc75","url":"_nuxt/recentes.DaK8ctL5.css"},{"revision":"4fb95e71e24b52cf1ae7ad166c4020a5","url":"_nuxt/perfil.C1TwmE74.css"},{"revision":"a5b09d7f47ad3b3a3ac45b400c78ece7","url":"_nuxt/pages.CIZmiFH8.css"},{"revision":"97b7aa02d71cc6c541504ea10e1fee7f","url":"_nuxt/pages.3nj7Z6-3.css"},{"revision":"6ad59eb87ab831c7a9be0557a320b5a6","url":"_nuxt/ouq3i1F8.js"},{"revision":"a86f547890ba57b50319267b1e1ad695","url":"_nuxt/ny_ufJJG.js"},{"revision":"40c2a0c90612ca71f55611a290899a6b","url":"_nuxt/noscroll.DrWb4tOw.css"},{"revision":"aa61533f2a29387ba2341e2cba4b3ae4","url":"_nuxt/navegar.CcnZmLym.css"},{"revision":"38b7f0b38a102e1b524086132952642c","url":"_nuxt/menu.B8Zv1MPp.css"},{"revision":"59154c4971da99157c72bc6bee67f55e","url":"_nuxt/manutencao.DIm-6Bk8.css"},{"revision":"1fc72e7ddbdc77a1a8624e6564ca2c39","url":"_nuxt/login.DA28MLwc.css"},{"revision":"dd63455bdd339503260917876ec47f97","url":"_nuxt/lista.Dt-AaVv_.css"},{"revision":"2996e58afd2099d18d1e0a222ca605a1","url":"_nuxt/levantamento_preventiva.D-3OeP-V.css"},{"revision":"3cac10f0f8155d0af3dc66162c4569c8","url":"_nuxt/leads.DP3_A8en.css"},{"revision":"70b1c8b576c234d52bdf3955a6c6296d","url":"_nuxt/landscape.BFEAchZd.css"},{"revision":"afbb84ca3222abffe47b01e97cb21e8d","url":"_nuxt/lKLwbiJT.js"},{"revision":"026e0d7acf2202a5c7f8513a3e690acc","url":"_nuxt/hinos.C01wgp59.css"},{"revision":"e1d580bc8c87679d55b0a1561835430f","url":"_nuxt/form.D8ztOVBm.css"},{"revision":"f5dadf1831c6c13c1ed5a6d0d6130ea7","url":"_nuxt/forgot-password.yKKeIOCk.css"},{"revision":"70a4a317a8b6dc6838f45970f408e899","url":"_nuxt/eventos._9-_PhVG.css"},{"revision":"dc50c8c849d6e5fbc035a88d4cf648fb","url":"_nuxt/evento.DTYwDAF5.css"},{"revision":"27db652686bbd2c7cec769d595d20eb0","url":"_nuxt/entry.7OCxrzsM.css"},{"revision":"44ecf398c8451f4823357944ac745851","url":"_nuxt/default.BllfGIqY.css"},{"revision":"21020c6731230f49ddff814c56363f03","url":"_nuxt/contato.B1VRy11C.css"},{"revision":"be68a8afc953d570ca900b2bef05db73","url":"_nuxt/clear.Cj1UNC5S.css"},{"revision":"905de20435906e46186fa1991841937b","url":"_nuxt/calendar.CCkmVUZ2.css"},{"revision":"2bf55a3e7016d975decc4d777880f464","url":"_nuxt/calendar-print.BDf46ykz.css"},{"revision":"a23290058c789b908cd29e28493a2627","url":"_nuxt/ampla.BdiKVozZ.css"},{"revision":"aaf83e03eba19fa468d28585ca0000a0","url":"_nuxt/agenda.CduTZFRL.css"},{"revision":"72e60435a89d7c3d5b87d91d81927d6e","url":"_nuxt/_id_.gbDZG_pL.css"},{"revision":"187b2225592bb7c2d27082bdf3767305","url":"_nuxt/_id_.Zb13Lnmn.css"},{"revision":"b32e8f1596bb32cfff602cf79de5eb94","url":"_nuxt/VMCznGgc.js"},{"revision":"16a328d6c22f9c6b051b9af19f3dd4b1","url":"_nuxt/QUVQEWDO.js"},{"revision":"8f0071f1a34595edc427c1a0459744d4","url":"_nuxt/QPmtBe76.js"},{"revision":"265ed4d21f21ef41c522dbb746881052","url":"_nuxt/LoadingSpinner.B8lNEaQd.css"},{"revision":"290bd74c08e8a78112df8bf5a85581f8","url":"_nuxt/K6BwZVtB.js"},{"revision":"c9ae7b6489f00be7e64a515b113b4b2c","url":"_nuxt/Hxx4TttQ.js"},{"revision":"396df6835e1954349f79cd851c71b639","url":"_nuxt/DuTh0Ibn.js"},{"revision":"9f71e0fa7f861b117e584b1d5f63f384","url":"_nuxt/Dt5ZFNBY.js"},{"revision":"6d69f580a43a562ce5db4d35dc152c67","url":"_nuxt/Dq1Wk5e4.js"},{"revision":"30eae6be2c1fc516cf57c6c9ed8c07f9","url":"_nuxt/Dm9BAzR6.js"},{"revision":"6e2baf709fd5436745f1b39c07bc6754","url":"_nuxt/Dlq4tOQN.js"},{"revision":"cc6ffeb0e65f2da7bb77eac53d30cbe0","url":"_nuxt/DgOb87uZ.js"},{"revision":"2e45aa1745f0b24395c33c8306dbaaf4","url":"_nuxt/DY6k2E_M.js"},{"revision":"b79c5c8e7651e043a26d853ecc44c61e","url":"_nuxt/DPiafQ5z.js"},{"revision":"0195d7c6bac324a68427bf1ce69b9146","url":"_nuxt/DI_HspXV.js"},{"revision":"8c1b35a9dedea2ae048804c4d34bd902","url":"_nuxt/DH_UFvWm.js"},{"revision":"81241ad3a6e96bcaf164abb2198e1f0f","url":"_nuxt/DFlsLsC5.js"},{"revision":"e8fed676e04797dcd52803c940972d0f","url":"_nuxt/DFSrjR1m.js"},{"revision":"1aa15c8bdf7a7133fd0df4ea2d89f712","url":"_nuxt/D7CEmj2Y.js"},{"revision":"6e0098aca43b9d7c89cbe8fd3ee40c13","url":"_nuxt/D0Dr7phT.js"},{"revision":"7f6828a4f8e261f30abd9eeb62baa4c8","url":"_nuxt/Cy5Rcmz5.js"},{"revision":"e56db29268f88ea4ddb3a0fd9ef17c97","url":"_nuxt/Cq6FmYHG.js"},{"revision":"422fe74e62e9eabfcaa6c15573c24572","url":"_nuxt/CpEMDfzt.js"},{"revision":"02cb6a17517aa0f06db98e030b585a4f","url":"_nuxt/CnVM_ygg.js"},{"revision":"365bf54dee817db87ca613a6c6b3cb7c","url":"_nuxt/ClkZNVnW.js"},{"revision":"0f1d451bf272fe7df3bd3e9d64dd9633","url":"_nuxt/CdPJLpPr.js"},{"revision":"8e99147c29b6b771c5fd6b60c5eb4d08","url":"_nuxt/C_jz5igd.js"},{"revision":"7bcab0d731d81e300c13ea2acc87c769","url":"_nuxt/C_BZDkAE.js"},{"revision":"8298fdf2413055adc132a3f39cbb3218","url":"_nuxt/CZl28Nv2.js"},{"revision":"e4e110dbd6240bbe8e827735e630e0a4","url":"_nuxt/CX-nzDcq.js"},{"revision":"d3b0d162e47d738b726590e42f9beb34","url":"_nuxt/CKp_4UUH.js"},{"revision":"672dcde39bea9ac011c86051ab50493c","url":"_nuxt/CKGpaQKX.js"},{"revision":"e7fea0c881ff53d797dfaf63a322fb84","url":"_nuxt/CF_AmSwY.js"},{"revision":"3810e32e66f1c7f362ffce5c3cd72787","url":"_nuxt/CFPBt_jc.js"},{"revision":"b72a3df3f9ad74beb87883813cc5573e","url":"_nuxt/C0dpILew.js"},{"revision":"d88b6c401face5194e99f4dd4920693f","url":"_nuxt/Bzo-DPNV.js"},{"revision":"41e67925382cf61bc26d070f9ade9d19","url":"_nuxt/By0ji7mG.js"},{"revision":"b3dc5f51c004de73231b628d65b57c33","url":"_nuxt/Bv23UcS0.js"},{"revision":"d334da3480a0701cf5db2e7a78e8875f","url":"_nuxt/BtioU-8x.js"},{"revision":"4e468bdf6e0b8f7899a536ebc316a529","url":"_nuxt/B_o3UCgU.js"},{"revision":"c4179a3517ba67843fe376fbd77ce23a","url":"_nuxt/BXPi8SVt.js"},{"revision":"e520e1096703d3b868950a25c8334da6","url":"_nuxt/BPvNthzS.js"},{"revision":"324aa6ea4fb9b4700f72695213d2c422","url":"_nuxt/BGR-bEqq.js"},{"revision":"9fad7fa91659479f2f915b53c4478f6b","url":"_nuxt/BFZWwe12.js"},{"revision":"a7e5c6b51e2dd45942f32522c35912fa","url":"_nuxt/BDOxEGJr.js"},{"revision":"366044364b56e7d6314d2bc4d7965443","url":"_nuxt/B-DSHRN9.js"},{"revision":"87514ee0187541a1fbc04237f137f0fe","url":"_nuxt/0B4jF_fk.js"},{"revision":"e5ef69d018aa87a1ac300581be8ed722","url":"_nuxt/builds/latest.json"},{"revision":"f6b6a6af5cf9f35363b80839bb39008e","url":"_nuxt/builds/meta/131e75b1-a0bf-4a2f-8073-851f78d3c525.json"},{"revision":"0fe378ad3b2faa6972e130bcd35585d7","url":"500/index.html"},{"revision":"0fe378ad3b2faa6972e130bcd35585d7","url":"404/index.html"},{"revision":"c1bcc4a7b1624553e892af551ad53ecb","url":"200/index.html"}] || []);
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
