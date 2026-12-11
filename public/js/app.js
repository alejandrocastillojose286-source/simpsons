(function () {
      // 1. Rosquilla interactiva en Hero (giro y contador)
      const donutStage = document.getElementById('hero-donut-stage');
      const donutClicksEl = document.getElementById('donut-clicks');
      let donutClicks = 0;
      let currentSpin = 0;

      if (donutStage) {
        donutStage.addEventListener('click', function () {
          donutClicks += 1;
          currentSpin += 35;
          if (donutClicksEl) donutClicksEl.textContent = String(donutClicks);
          donutStage.style.transform = 'rotate(' + currentSpin + 'deg) scale(1.06)';
          setTimeout(function () {
            donutStage.style.transform = '';
          }, 260);
        });
      }

      // 2. Cambio de ángulo en el Salón 742
      const angleTabs = document.querySelectorAll('.angle-tab');
      const livingFrame = document.getElementById('living-room-frame');
      const angleReadout = document.getElementById('angle-readout');
      const angleLabels = { '0': '0° FRONTAL', '-4': '-4° INCLINADO', '4': '+4° SOFÁ' };

      angleTabs.forEach(function (tab) {
        tab.addEventListener('click', function () {
          const deg = tab.getAttribute('data-angle') || '0';
          angleTabs.forEach(function (t) {
            t.setAttribute('aria-selected', 'false');
            t.className = 'angle-tab inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg cursor-pointer';
          });
          tab.setAttribute('aria-selected', 'true');
          tab.className = 'angle-tab inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-primary-container text-light-on-primary-container border border-light-on-surface font-label text-label-lg cursor-pointer';

          if (livingFrame) {
            livingFrame.style.transform = 'rotate(' + deg + 'deg) scale(' + (deg === '0' ? '1' : '0.98') + ')';
          }
          if (angleReadout) {
            angleReadout.textContent = angleLabels[deg] || '0° FRONTAL';
          }
        });
      });

      // 3. Hotspots del Salón 742
      const spotData = {
        sofa: {
          badge: 'SOFÁ TERRACOTA',
          hex: '#C96B2B',
          title: 'El trono de la familia',
          desc: 'Más de 700 gags del sofá distintos han transformado este mueble naranja en un barco pirata, un circuito de Fórmula 1 y hasta una nave espacial.',
          badgeBg: 'bg-couch-terracotta text-light-on-surface'
        },
        pared: {
          badge: 'PARED ROSA',
          hex: '#F69EC4',
          title: 'El rosa icónico del 742',
          desc: 'Matt Groening eligió tonos pastel contrastantes para que la piel amarilla (#FED90F) destacara al instante en televisores CRT de los años 90.',
          badgeBg: 'bg-living-room-pink text-light-on-surface'
        },
        alfombra: {
          badge: 'ALFOMBRA TURQUESA',
          hex: '#00A896',
          title: 'Piso turquesa y tapete ovalado',
          desc: 'El contraste entre el suelo turquesa y el tapete rosa-púrpura crea un marco visual inmediato para Lisa y Bart frente al televisor.',
          badgeBg: 'bg-carpet-teal text-light-on-surface'
        },
        lampara: {
          badge: 'LÁMPARA PÚRPURA',
          hex: '#7E569E',
          title: 'Luz de mesita y teléfono verde',
          desc: 'Junto al sofá descansa la lámpara púrpura inclinada y el teléfono turquesa donde Moe recibe las bromas de El Barto.',
          badgeBg: 'bg-lampshade-purple text-light-on-primary'
        }
      };

      const spotBadge = document.getElementById('spot-badge');
      const spotHex = document.getElementById('spot-hex');
      const spotTitle = document.getElementById('spot-title');
      const spotDesc = document.getElementById('spot-desc');

      document.querySelectorAll('.hotspot-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          const key = btn.getAttribute('data-spot');
          const info = spotData[key];
          if (!info) return;
          spotBadge.textContent = info.badge;
          spotBadge.className = 'px-gutter-sm py-gutter-xs rounded-full font-mono text-label-sm uppercase ' + info.badgeBg;
          spotHex.textContent = info.hex;
          spotTitle.textContent = info.title;
          spotDesc.textContent = info.desc;
        });
      });

      // 4. Botón "Activar gag del sofá" + botón "Dato al azar"
      const btnCouchGag = document.getElementById('btn-couch-gag');
      const btnGagHeader = document.getElementById('btn-gag-header');
      const gags = [
        'Gag #402: La familia entra corriendo y se convierte en piezas de LEGO.',
        'Gag #118: Todos llegan en paracaídas excepto Homer, cuyo paracaídas es un jamón.',
        'Gag #551: El sofá cobra vida y persigue a la familia por todo Springfield.',
        'Gag #229: El salón se transforma en una portada clásica de álbum psicodélico.'
      ];
      function triggerCouchGag() {
        if (livingFrame) {
          livingFrame.classList.remove('animate-couch-bounce');
          void livingFrame.offsetWidth;
          livingFrame.classList.add('animate-couch-bounce');
        }
        const pick = gags[Math.floor(Math.random() * gags.length)];
        if (spotTitle) spotTitle.textContent = '¡Gag del sofá activado!';
        if (spotDesc) spotDesc.textContent = pick;
      }
      if (btnCouchGag) btnCouchGag.addEventListener('click', triggerCouchGag);
      if (btnGagHeader) btnGagHeader.addEventListener('click', triggerCouchGag);

      // 5. Tarjetas de personajes que giran/cambian al hacer clic
      const charSecrets = {
        homer: {
          front: 'Inspector de seguridad nuclear, amante de las rosquillas y la cerveza Duff.',
          back: '«¡A la grande le puse Cuca!» · Ha tenido más de 180 trabajos distintos, incluyendo astronauta de la NASA.'
        },
        marge: {
          front: 'El corazón paciente de Evergreen Terrace, pintora y experta en pretzels.',
          back: '«Mmm...» · Su peinado azul mide casi 60 cm y guarda desde dinero hasta a Maggie en emergencias.'
        },
        bart: {
          front: 'Patinador rebelde de 10 años, rey de las bromas telefónicas a Moe.',
          back: '«¡Ay, caramba!» · Su camiseta es rojo-coral en la serie, aunque en mercancía clásica suele verse azul.'
        },
        lisa: {
          front: 'Saxofonista de jazz, defensora del planeta y la mente más brillante de la casa.',
          back: '«Si alguien me necesita, estaré en mi cuarto.» · Tiene un coeficiente intelectual de 159 y domina el saxo barítono.'
        },
        maggie: {
          front: 'Silenciosa pero letal con un martillo; disparó al Sr. Burns (sin querer).',
          back: '*Chupete* · Su primera palabra oficial fue «Papi», con la voz de Elizabeth Taylor.'
        }
      };

      document.querySelectorAll('.char-card').forEach(function (card) {
        card.dataset.flipped = 'false';
        card.addEventListener('click', function () {
          const key = card.getAttribute('data-char');
          const bodyEl = card.querySelector('.char-body');
          const secret = charSecrets[key];
          if (!secret || !bodyEl) return;
          const isFlipped = card.dataset.flipped === 'true';
          card.dataset.flipped = isFlipped ? 'false' : 'true';
          bodyEl.textContent = isFlipped ? secret.front : secret.back;
          card.classList.toggle('bg-simpson-yellow', !isFlipped);
          card.classList.toggle('bg-light-surface-container-lowest', isFlipped);
        });
      });

      // 6. Terminal Frink-OS interactiva
      const termOut = document.getElementById('terminal-output');
      const cmdResponses = {
        donas: [
          { text: '▲ frink-os donas --stock --ubicacion=planta-nuclear', cls: 'text-simpson-yellow' },
          { text: '✓ Lard Lad Donuts: 144 glaseadas rosas en tránsito', cls: 'text-dark-secondary' },
          { text: '✓ Sector 7G: 0 disponibles (Homer las consumió hace 4 min)', cls: 'text-light-inverse-on-surface' },
          { text: '→ Nivel de azúcar en consola: CRÍTICO (glavin!)', cls: 'text-dark-on-surface-variant' }
        ],
        planta: [
          { text: '▲ frink-os sector7g --alerta --turno=tarde', cls: 'text-simpson-yellow' },
          { text: '✓ Días sin accidentes: 0 (reiniciado por siesta en consola)', cls: 'text-dark-secondary' },
          { text: '✓ Cámaras del Sr. Burns: Activas · «Excelente...»', cls: 'text-light-inverse-on-surface' },
          { text: '→ Recomendación: Mantener alejado de botones rojos.', cls: 'text-dark-on-surface-variant' }
        ],
        pizarra: [
          { text: '▲ frink-os bart --pizarra --aleatorio', cls: 'text-simpson-yellow' },
          { text: '✓ «No volveré a desperdiciar tiza.» — Episodio 1x02', cls: 'text-dark-secondary' },
          { text: '✓ «No soy un dentista.» — Episodio 4x15', cls: 'text-light-inverse-on-surface' },
          { text: '→ Total de castigos archivados: 320+ líneas.', cls: 'text-dark-on-surface-variant' }
        ]
      };

      document.querySelectorAll('.cmd-pill').forEach(function (pill) {
        pill.addEventListener('click', function () {
          const cmd = pill.getAttribute('data-cmd');
          const lines = cmdResponses[cmd];
          if (!lines || !termOut) return;
          termOut.innerHTML = '';
          lines.forEach(function (line, idx) {
            setTimeout(function () {
              const p = document.createElement('p');
              p.className = line.cls;
              p.textContent = line.text;
              termOut.appendChild(p);
            }, idx * 140);
          });
        });
      });
    })();


(function () {
      const kpiDays = document.getElementById('kpi-days');
      const kpiTemp = document.getElementById('kpi-temp');
      const kpiTempStatus = document.getElementById('kpi-temp-status');
      const kpiDonuts = document.getElementById('kpi-donuts');
      const kpiBurns = document.getElementById('kpi-burns');
      const reactorMw = document.getElementById('reactor-mw');
      const sliderA = document.getElementById('slider-rod-a');
      const sliderB = document.getElementById('slider-rod-b');
      const valA = document.getElementById('val-rod-a');
      const valB = document.getElementById('val-rod-b');
      const plantLog = document.getElementById('plant-log');
      const meltdownBanner = document.getElementById('meltdown-banner');
      const consoleStage = document.getElementById('console-stage');

      let days = 0;
      let donuts = 3;

      function appendLog(msg, cls) {
        if (!plantLog) return;
        const p = document.createElement('p');
        p.className = cls || 'text-light-inverse-on-surface';
        p.textContent = msg;
        plantLog.appendChild(p);
        if (plantLog.children.length > 5) {
          plantLog.removeChild(plantLog.firstElementChild);
        }
      }

      function updateReactor() {
        const a = Number(sliderA ? sliderA.value : 65);
        const b = Number(sliderB ? sliderB.value : 50);
        if (valA) valA.textContent = a + '%';
        if (valB) valB.textContent = b + '%';

        const temp = Math.round(320 + (a + b) * 1.4);
        const mw = Math.round(280 + (a + b) * 3.1);
        if (kpiTemp) kpiTemp.textContent = temp + ' °C';
        if (reactorMw) reactorMw.textContent = mw + ' MW';

        if (temp > 560) {
          if (kpiTempStatus) {
            kpiTempStatus.textContent = 'CRÍTICO';
            kpiTempStatus.className = 'self-start px-gutter-sm py-gutter-xs rounded-full bg-lisa-coral text-light-on-surface border border-light-on-surface font-mono text-label-sm uppercase';
          }
          if (kpiBurns) kpiBurns.textContent = '«¡Suelten los perros!»';
        } else {
          if (kpiTempStatus) {
            kpiTempStatus.textContent = 'ESTABLE';
            kpiTempStatus.className = 'self-start px-gutter-sm py-gutter-xs rounded-full bg-simpson-yellow text-light-on-primary-container border border-light-on-surface font-mono text-label-sm uppercase';
          }
          if (kpiBurns) kpiBurns.textContent = '«Excelente...»';
        }
      }

      if (sliderA) sliderA.addEventListener('input', function () {
        updateReactor();
        appendLog('▲ Barra A ajustada al ' + sliderA.value + '%', 'text-dark-secondary');
      });
      if (sliderB) sliderB.addEventListener('input', function () {
        updateReactor();
        appendLog('▲ Barra B ajustada al ' + sliderB.value + '%', 'text-dark-secondary');
      });

      document.getElementById('btn-add-day')?.addEventListener('click', function () {
        days += 1;
        if (kpiDays) kpiDays.textContent = String(days);
        appendLog('✓ Turno seguro completado: ' + days + ' días sin incidentes', 'text-dark-secondary');
      });

      document.getElementById('btn-nap-homer')?.addEventListener('click', function () {
        days = 0;
        if (kpiDays) kpiDays.textContent = '0';
        appendLog('▲ Homer se durmió sobre la consola · Contador reiniciado a 0', 'text-simpson-yellow');
      });

      document.getElementById('btn-eat-donut')?.addEventListener('click', function () {
        if (donuts > 0) donuts -= 1;
        if (kpiDonuts) kpiDonuts.textContent = donuts + ' / 12';
        appendLog(donuts === 0 ? '▲ ¡Sin donas! Nivel de alerta en Sector 7G' : '✓ Homer comió una rosquilla glaseada', 'text-simpson-yellow');
      });

      document.getElementById('btn-refill-donut')?.addEventListener('click', function () {
        donuts = 12;
        if (kpiDonuts) kpiDonuts.textContent = '12 / 12';
        appendLog('✓ Caja de Lard Lad Donuts repuesta (12 / 12)', 'text-dark-secondary');
      });

      function triggerMeltdown() {
        if (meltdownBanner) meltdownBanner.hidden = false;
        if (consoleStage) {
          consoleStage.classList.remove('animate-console-shake');
          void consoleStage.offsetWidth;
          consoleStage.classList.add('animate-console-shake');
        }
        days = 0;
        if (kpiDays) kpiDays.textContent = '0';
        if (kpiBurns) kpiBurns.textContent = '«¡Smithers, quién es ese imbécil!»';
        appendLog('▲ ALERTA: Botón rojo pulsado en Sector 7G', 'text-simpson-yellow');
      }

      function resetPlant() {
        if (meltdownBanner) meltdownBanner.hidden = true;
        if (sliderA) sliderA.value = '65';
        if (sliderB) sliderB.value = '50';
        updateReactor();
        appendLog('✓ Núcleo estabilizado. Sector 7G operando con normalidad.', 'text-dark-secondary');
      }

      document.getElementById('btn-red-emergency')?.addEventListener('click', triggerMeltdown);
      document.getElementById('btn-fix-meltdown')?.addEventListener('click', resetPlant);
      document.getElementById('btn-reset-plant')?.addEventListener('click', resetPlant);

      // Cambio de ángulo de consola
      document.querySelectorAll('.tilt-tab').forEach(function (tab) {
        tab.addEventListener('click', function () {
          const deg = tab.getAttribute('data-tilt') || '0';
          document.querySelectorAll('.tilt-tab').forEach(function (t) {
            t.setAttribute('aria-selected', 'false');
            t.className = 'tilt-tab inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md text-light-on-surface-variant hover:text-light-on-surface font-label text-label-lg cursor-pointer';
          });
          tab.setAttribute('aria-selected', 'true');
          tab.className = 'tilt-tab inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md bg-light-primary-container text-light-on-primary-container border border-light-on-surface font-label text-label-lg cursor-pointer';
          if (consoleStage) {
            consoleStage.style.transform = 'rotate(' + deg + 'deg)';
          }
        });
      });
    })();

async function syncApiStatus() {
  const indicator = document.querySelector('[data-api-status]');
  if (!indicator) return;

  try {
    const response = await fetch('/api/status');
    if (!response.ok) throw new Error('Status request failed: ' + response.status);
    const status = await response.json();
    if (status.state !== 'online') throw new Error('Unexpected API status');
    indicator.dataset.state = 'online';
    indicator.setAttribute('aria-label', 'Servidor conectado');
  } catch (error) {
    indicator.dataset.state = 'offline';
    indicator.setAttribute('aria-label', 'Servidor sin conexión');
    console.error('No se pudo consultar el estado de Springfield Hub:', error);
  }
}

syncApiStatus();

function initializeMobileNavigation() {
  const toggle = document.querySelector('[data-nav-toggle]');
  const navigation = document.getElementById('primary-navigation');
  if (!toggle || !navigation) return;

  function closeNavigation() {
    navigation.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir navegación');
    toggle.querySelector('.material-symbols-outlined').textContent = 'menu';
  }

  toggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Cerrar navegación' : 'Abrir navegación');
    toggle.querySelector('.material-symbols-outlined').textContent = isOpen ? 'close' : 'menu';
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeNavigation();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
      closeNavigation();
      toggle.focus();
    }
  });
}

initializeMobileNavigation();
