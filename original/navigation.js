document.addEventListener('change', event => {
  const menu = event.target
  if (menu.matches('select[data-pages]') && menu.value) {
    const page = new URL(menu.value, location.href)
    if (page.origin === location.origin || page.hostname === 'web.archive.org') {
      location.assign(page)
    }
  }
})
