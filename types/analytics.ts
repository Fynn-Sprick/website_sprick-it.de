export interface PageView {
  path: string
  views: number
  uniqueVisitors: number
  averageTimeOnPage: number // in Sekunden
  bounceRate: number // in Prozent
  date: string
}

export interface DailyStats {
  date: string
  pageViews: number
  uniqueVisitors: number
  newVisitors: number
  returningVisitors: number
  averageSessionDuration: number // in Sekunden
  bounceRate: number // in Prozent
}

export interface FormSubmission {
  type: "contact" | "booking" | "newsletter"
  count: number
  date: string
}

export interface BlogStats {
  postId: string
  title: string
  views: number
  comments: number
  shares: number
}

export interface DeviceStats {
  device: "desktop" | "tablet" | "mobile"
  count: number
  percentage: number
}

export interface BrowserStats {
  browser: string
  count: number
  percentage: number
}

export interface CountryStats {
  country: string
  count: number
  percentage: number
}

export interface ReferrerStats {
  source: string
  count: number
  percentage: number
}

export interface AnalyticsDashboardData {
  totalPageViews: number
  totalUniqueVisitors: number
  averageBounceRate: number
  averageSessionDuration: number
  dailyStats: DailyStats[]
  topPages: PageView[]
  formSubmissions: FormSubmission[]
  blogStats: BlogStats[]
  deviceStats: DeviceStats[]
  browserStats: BrowserStats[]
  countryStats: CountryStats[]
  referrerStats: ReferrerStats[]
}
