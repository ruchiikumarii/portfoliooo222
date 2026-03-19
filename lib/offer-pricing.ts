export const OFFER_LOCAL_STORAGE_KEY = "offerStartTime"
export const OFFER_DURATION_MS = 15 * 60 * 1000
export const OFFER_RESET_MS = 24 * 60 * 60 * 1000

export const OFFER_PRICES = {
  starter: {
    offer: "₹9,999",
    regular: "₹14,999",
  },
  growth: {
    offer: "₹19,999",
    regular: "₹24,999",
  },
  premium: {
    offer: "₹29,999",
    regular: "₹34,999",
  },
} as const
