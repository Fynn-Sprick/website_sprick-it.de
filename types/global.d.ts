interface Window {
  dataLayer: any[]
  gtag: (...args: any[]) => void
  instgrm?: {
    Embeds: {
      process: () => void
    }
  }
  twttr?: {
    widgets: {
      load: (element?: HTMLElement) => void
    }
  }
}
