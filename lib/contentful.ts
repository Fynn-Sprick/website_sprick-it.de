import { createClient } from "contentful"

function getClient() {
  // Contentful-Client erstellen
  const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID || "",
    accessToken: process.env.CONTENTFUL_ACCESS_TOKEN || "",
  })

  return client
}

export { getClient }
