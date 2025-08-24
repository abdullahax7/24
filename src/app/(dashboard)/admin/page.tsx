import { requireAdmin } from '@/lib/auth'
import { db } from '@/lib/db'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default async function AdminDashboard() {
  await requireAdmin()

  const [
    categoriesCount,
    phoneModelsCount,
    partsCount,
    stockItemsCount,
    availableStock,
    lowStockItems
  ] = await Promise.all([
    db.category.count(),
    db.phoneModel.count(),
    db.part.count(),
    db.stockItem.count(),
    db.stockItem.count({ where: { status: 'AVAILABLE' } }),
    db.stockItem.count({ where: { quantity: { lte: 5 } } })
  ])

  const recentStockItems = await db.stockItem.findMany({
    take: 5,
    orderBy: { createdAt: 'desc' },
    include: {
      phoneModel: { include: { category: true } },
      part: true
    }
  })

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Overview of your inventory management system
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Categories</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{categoriesCount}</div>
            <p className="text-xs text-muted-foreground">
              Phone categories
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Phone Models</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{phoneModelsCount}</div>
            <p className="text-xs text-muted-foreground">
              Different models
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Parts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{partsCount}</div>
            <p className="text-xs text-muted-foreground">
              Available parts
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Items</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stockItemsCount}</div>
            <p className="text-xs text-muted-foreground">
              {availableStock} available
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Stock Items</CardTitle>
            <CardDescription>
              Latest items added to inventory
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentStockItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div>
                  <p className="font-medium">
                    {item.itemType === 'PHONE' 
                      ? `${item.phoneModel?.brand} ${item.phoneModel?.name}`
                      : item.part?.name
                    }
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {item.itemType === 'PHONE' ? 'Phone' : 'Part'} • 
                    Qty: {item.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">${item.sellingPrice.toString()}</p>
                  <Badge variant={item.status === 'AVAILABLE' ? 'default' : 'secondary'}>
                    {item.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
            <CardDescription>
              Current system health and alerts
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Available Stock</span>
              <Badge variant="default">{availableStock} items</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Low Stock Alert</span>
              <Badge variant={lowStockItems > 0 ? 'destructive' : 'default'}>
                {lowStockItems} items
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Database Status</span>
              <Badge variant="default">Connected</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span>Search Engine</span>
              <Badge variant="secondary">Elasticsearch</Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}