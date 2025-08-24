import { requireWorkerOrAdmin } from '@/lib/auth'
import { db } from '@/lib/db'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { AlertTriangle, Package, Smartphone, Wrench } from 'lucide-react'

export default async function WorkerDashboard() {
  await requireWorkerOrAdmin()

  const [
    availablePhones,
    availableParts,
    lowStockCount,
    recentStock
  ] = await Promise.all([
    db.stockItem.count({ 
      where: { 
        status: 'AVAILABLE',
        itemType: 'PHONE'
      } 
    }),
    db.stockItem.count({ 
      where: { 
        status: 'AVAILABLE',
        itemType: 'PART'
      } 
    }),
    db.stockItem.count({ 
      where: { 
        quantity: { lte: 5 },
        status: 'AVAILABLE'
      } 
    }),
    db.stockItem.findMany({
      take: 8,
      where: { status: 'AVAILABLE' },
      orderBy: { createdAt: 'desc' },
      include: {
        phoneModel: { 
          include: { category: true } 
        },
        part: true
      }
    })
  ])

  const lowStockItems = await db.stockItem.findMany({
    where: { 
      quantity: { lte: 5 },
      status: 'AVAILABLE'
    },
    take: 5,
    include: {
      phoneModel: true,
      part: true
    }
  })

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Worker Dashboard</h1>
        <p className="text-muted-foreground">
          Current inventory status and available items
        </p>
      </div>

      {lowStockCount > 0 && (
        <Alert className="border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>{lowStockCount}</strong> items are running low on stock (5 or fewer remaining)
          </AlertDescription>
        </Alert>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Phones</CardTitle>
            <Smartphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{availablePhones}</div>
            <p className="text-xs text-muted-foreground">
              Ready for sale
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Parts</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{availableParts}</div>
            <p className="text-xs text-muted-foreground">
              For repairs
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alert</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${lowStockCount > 0 ? 'text-orange-600' : 'text-green-600'}`}>
              {lowStockCount}
            </div>
            <p className="text-xs text-muted-foreground">
              Items need restocking
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Stock Additions</CardTitle>
            <CardDescription>
              Latest items added to inventory
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentStock.map((item) => (
              <div key={item.id} className="flex items-center justify-between">
                <div className="space-y-1">
                  <p className="font-medium">
                    {item.itemType === 'PHONE' 
                      ? `${item.phoneModel?.brand} ${item.phoneModel?.name}`
                      : item.part?.name
                    }
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Badge variant={item.itemType === 'PHONE' ? 'default' : 'secondary'}>
                      {item.itemType}
                    </Badge>
                    <span>Qty: {item.quantity}</span>
                    <Badge variant={item.condition === 'NEW' ? 'default' : 'outline'}>
                      {item.condition}
                    </Badge>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">
                    ${item.sellingPrice}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Min: ${item.minSellingPrice}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Low Stock Items</CardTitle>
            <CardDescription>
              Items that need immediate restocking
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {lowStockItems.length > 0 ? (
              lowStockItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-medium">
                      {item.itemType === 'PHONE' 
                        ? `${item.phoneModel?.brand} ${item.phoneModel?.name}`
                        : item.part?.name
                      }
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Badge variant="outline">
                        {item.itemType}
                      </Badge>
                      <Badge variant="destructive">
                        Only {item.quantity} left
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">
                      ${item.sellingPrice}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Cost: ${item.buyingCost}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-muted-foreground py-4">
                <Package className="mx-auto h-8 w-8 mb-2 opacity-50" />
                <p>All items are well stocked!</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}