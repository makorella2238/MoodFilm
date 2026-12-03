import { type TitleListItemResponseType } from '@app/api'

interface Site {
  label: string
  color: string
  types: TitleListItemResponseType[]
  titleSelector?: string
  yearSelector?: string
}

const SITE_SUFFIX =
  /\s*[-–—|:]\s*(Кинопоиск|Kinopoisk|IMDb|Steam|PlayStation|Goodreads).*$/i

const SITE_PREFIX = /^(Save|Купить|Buy)\s+/i

const NOISE =
  /\s+on Steam$|\s+(PS[45])(\s*&\s*PS[45])?$|\s+(фильм|сериал|мультфильм|аниме)?,?\s*\d{4}$|[™®]/gi

const TITLE_YEAR = /[([,]\s*(?:[^)\]\d]*)(\d{4})/
const TEXT_YEAR = /\b(?:19|20)\d{2}\b/

const SITES: Record<string, Site> = {
  'kinopoisk.ru': {
    label: 'КиноПоиск',
    color: 'text-[#ff6a1a]',
    types: ['MOVIE', 'TV_SHOW', 'ANIME'],
    titleSelector: '[class*="originalTitle"]'
  },
  'imdb.com': {
    label: 'IMDb',
    color: 'text-[#f5c518]',
    types: ['MOVIE', 'TV_SHOW']
  },
  'store.steampowered.com': {
    label: 'Steam',
    color: 'text-[#66c0f4]',
    types: ['GAME'],
    titleSelector: '#appHubAppName',
    yearSelector: '.release_date .date'
  },
  'store.playstation.com': {
    label: 'PlayStation Store',
    color: 'text-[#4a8df5]',
    types: ['GAME'],
    yearSelector: '[data-qa="gameInfo#releaseInformation#releaseDate-value"]'
  },
  'goodreads.com': {
    label: 'Goodreads',
    color: 'text-[#d8b88a]',
    types: ['BOOK']
  }
}

const readTexts = async (tabId: number, selectors: (string | undefined)[]) => {
  const [result] = await browser.scripting
    .executeScript({
      target: { tabId },
      func: (values: (string | null)[]) =>
        values.map(
          value =>
            (value && document.querySelector(value)?.textContent?.trim()) ||
            null
        ),
      args: [selectors.map(selector => selector ?? null)]
    })
    .catch(() => [])

  return result?.result ?? []
}

export const getPageTitle = async () => {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true })
  const host = tab?.url ? new URL(tab.url).hostname : ''
  const hostKey = Object.keys(SITES).find(item => host.endsWith(item))
  const site = hostKey ? SITES[hostKey] : undefined
  const rawTitle = tab?.title ?? ''

  const pageTitle = rawTitle
    .replace(SITE_PREFIX, '')
    .replace(SITE_SUFFIX, '')
    .replace(/\s*[([]\d{4}[)\]]/g, '')
    .replace(NOISE, '')
    .trim()

  const [domTitle, domYear] =
    tab?.id && site
      ? await readTexts(tab.id, [site.titleSelector, site.yearSelector])
      : []

  const year = rawTitle.match(TITLE_YEAR)?.[1] ?? domYear?.match(TEXT_YEAR)?.[0]

  return {
    title: domTitle || pageTitle,
    year: year ? Number(year) : undefined,
    types: site?.types,
    source: site && { label: site.label, color: site.color },
    isSupported: !!site
  }
}
