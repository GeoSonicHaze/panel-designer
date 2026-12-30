// Only the public Pages site. Use GoatCounter's pixel API with fixed paths
// so project names, query strings and arbitrary URLs never enter the payload.
(() => {
  const base = '/panel-designer/'
  const page = location.pathname.replace(/index\.html$/, '')
  if (location.origin !== 'https://geosonichaze.github.io' ||
      ![base, base + 'hp-calculator/', base + 'app/',
        base + 'guides/design-a-eurorack-panel/',
        base + 'guides/eurorack-panel-dimensions/',
        base + 'guides/order-a-pcb-panel/',
        base + 'guides/replacement-panel-from-photo/',
        base + 'guides/aluminium-vs-fr4/',
        base + 'guides/eurorack-panel-templates/',
      ].includes(page) ||
      navigator.globalPrivacyControl || navigator.doNotTrack === '1' || navigator.webdriver) return
  try {
    if (localStorage.getItem('skipgc') === 't') return
  } catch { return }

  function count(event) {
    const params = new URLSearchParams({ p: event || page, rnd: String(Math.random()) })
    if (event) params.set('e', '1')
    if (document.referrer) {
      const source = new URL(document.referrer)
      if (source.protocol === 'https:' || source.protocol === 'http:') params.set('r', source.origin)
    }
    fetch('https://geosonichaze.goatcounter.com/count?' + params, {
      mode: 'no-cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true,
    }).catch(() => {})
  }

  if (page === base + 'app/') {
    const ready = () => document.querySelector('#root [data-testid="save-project"]')
    if (ready()) count()
    else {
      const observer = new MutationObserver(() => {
        if (!ready()) return
        observer.disconnect()
        count()
      })
      observer.observe(document.getElementById('root'), { childList: true, subtree: true })
    }
    document.addEventListener('click', e => {
      if (e.target.closest('a[href^="blob:"][download$="-gerber.zip"]')) count('gerber-export')
    }, true)
  } else {
    count()
    document.addEventListener('click', e => {
      if (e.target.closest('a[download][href^="./downloads/"]')) count('standalone-download')
    }, true)
  }
})()
