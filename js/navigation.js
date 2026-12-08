const languageStorageKey = 'oiassokamerata-lang'
let currentLang

document.addEventListener('DOMContentLoaded', () => {
    const navButton = document.getElementById('navButton')
    const menu = document.getElementById('navMenu')

    navButton.addEventListener('click', () => {
        const open = menu.classList.toggle('w3-show')
        navButton.setAttribute('aria-expanded', String(open))
    })

    document.addEventListener('click', event => {
        if (!navButton.contains(event.target) && menu.classList.contains('w3-show')) {
            menu.classList.remove('w3-show')
            navButton.setAttribute('aria-expanded', 'false')
        }
    })

    document.querySelectorAll('.langButton').forEach(button => {
        button.addEventListener('click', () => {
            const lang = button.getAttribute('key')
            setLang(lang)
            try {
                sessionStorage.setItem(languageStorageKey, lang)
            } catch {
                // Language switching still works when storage is disabled.
            }
        })
    })

    setLang(getStoredLang())
})

window.addEventListener('pageshow', event => {
    if (event.persisted) setLang(getStoredLang())
})

function getStoredLang() {
    try {
        return sessionStorage.getItem(languageStorageKey) === 'es' ? 'es' : 'eu'
    } catch {
        return 'eu'
    }
}

function setLang(lang) {
    currentLang = lang
    document.documentElement.lang = lang
    document.dispatchEvent(new Event('hizkuntza-aldatu'))
    setLangElem(document, lang)

    document.querySelectorAll('time[data-localized-date]').forEach(time => {
        const [year, month, day] = time.dateTime.split('-')
        time.textContent = lang === 'eu' ? `${year}/${month}/${day}` : `${day}/${month}/${year}`
    })

    document.getElementById('navButton').setAttribute('aria-label', strings[lang].menua)
    document.querySelectorAll('.langButton').forEach(button => {
        button.style.display = button.getAttribute('key') === lang ? 'none' : ''
    })
}

function setLangElem(elem, lang) {
    elem.querySelectorAll('.lang').forEach(subElem => {
        const key = subElem.getAttribute('key')
        subElem.innerHTML = strings[lang][key]
    })
}
