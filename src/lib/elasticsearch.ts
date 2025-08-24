import { Client } from '@elastic/elasticsearch'

if (!process.env.ELASTICSEARCH_NODE) {
  throw new Error('ELASTICSEARCH_NODE environment variable is required')
}

export const esClient = new Client({
  node: process.env.ELASTICSEARCH_NODE,
  auth: process.env.ELASTICSEARCH_USERNAME && process.env.ELASTICSEARCH_PASSWORD
    ? {
        username: process.env.ELASTICSEARCH_USERNAME,
        password: process.env.ELASTICSEARCH_PASSWORD,
      }
    : undefined,
})

export const INDICES = {
  PHONE_MODELS: 'phone_models',
  PARTS: 'parts',
  STOCK_ITEMS: 'stock_items',
}

export async function initializeIndices() {
  try {
    for (const [name, index] of Object.entries(INDICES)) {
      const exists = await esClient.indices.exists({ index })
      
      if (!exists) {
        await esClient.indices.create({
          index,
          body: getIndexMapping(name),
        })
        console.log(`Created Elasticsearch index: ${index}`)
      }
    }
  } catch (error) {
    console.error('Error initializing Elasticsearch indices:', error)
  }
}

function getIndexMapping(indexName: string) {
  const baseMapping = {
    mappings: {
      properties: {
        id: { type: 'keyword' },
        createdAt: { type: 'date' },
        updatedAt: { type: 'date' },
      },
    },
  }

  switch (indexName) {
    case 'PHONE_MODELS':
      return {
        ...baseMapping,
        mappings: {
          properties: {
            ...baseMapping.mappings.properties,
            name: { 
              type: 'text',
              analyzer: 'standard',
              fields: { keyword: { type: 'keyword' } }
            },
            brand: { 
              type: 'text',
              analyzer: 'standard',
              fields: { keyword: { type: 'keyword' } }
            },
            description: { type: 'text' },
            categoryId: { type: 'keyword' },
            category: {
              properties: {
                name: { type: 'text' },
                description: { type: 'text' },
              }
            }
          },
        },
      }

    case 'PARTS':
      return {
        ...baseMapping,
        mappings: {
          properties: {
            ...baseMapping.mappings.properties,
            name: { 
              type: 'text',
              analyzer: 'standard',
              fields: { keyword: { type: 'keyword' } }
            },
            description: { type: 'text' },
            partType: { type: 'keyword' },
          },
        },
      }

    case 'STOCK_ITEMS':
      return {
        ...baseMapping,
        mappings: {
          properties: {
            ...baseMapping.mappings.properties,
            itemType: { type: 'keyword' },
            imei: { type: 'keyword' },
            sku: { type: 'keyword' },
            quantity: { type: 'integer' },
            buyingCost: { type: 'double' },
            sellingPrice: { type: 'double' },
            condition: { type: 'keyword' },
            status: { type: 'keyword' },
            notes: { type: 'text' },
            phoneModel: {
              properties: {
                name: { type: 'text' },
                brand: { type: 'text' },
              }
            },
            part: {
              properties: {
                name: { type: 'text' },
                partType: { type: 'keyword' },
              }
            }
          },
        },
      }

    default:
      return baseMapping
  }
}

export async function indexDocument(index: string, id: string, document: Record<string, unknown>) {
  try {
    await esClient.index({
      index,
      id,
      body: document,
      refresh: 'wait_for',
    })
  } catch (error) {
    console.error(`Error indexing document in ${index}:`, error)
  }
}

export async function deleteDocument(index: string, id: string) {
  try {
    await esClient.delete({
      index,
      id,
      refresh: 'wait_for',
    })
  } catch (error) {
    console.error(`Error deleting document from ${index}:`, error)
  }
}

export async function searchDocuments(index: string, query: Record<string, unknown>) {
  try {
    const response = await esClient.search({
      index,
      body: query,
    })
    
    return response.body.hits
  } catch (error) {
    console.error(`Error searching in ${index}:`, error)
    return { hits: [], total: { value: 0 } }
  }
}