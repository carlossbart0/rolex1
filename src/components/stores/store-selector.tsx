'use client'

import { useState } from 'react'
import { Check, ChevronsUpDown, Building2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'

// Demo stores - esto vendrá de la API
const demoStores = [
  { id: '1', code: '001', name: 'Centro Historico', region: 'Norte' },
  { id: '2', code: '002', name: 'Plaza Mayor', region: 'Norte' },
  { id: '3', code: '003', name: 'Mall del Sur', region: 'Sur' },
  { id: '4', code: '004', name: 'Terminal', region: 'Centro' },
  { id: '5', code: '005', name: 'Aeropuerto', region: 'Este' },
]

export function StoreSelector() {
  const [open, setOpen] = useState(false)
  const [selectedStore, setSelectedStore] = useState(demoStores[0])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[240px] justify-between"
        >
          <div className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-muted-foreground" />
            <span className="truncate">
              {selectedStore ? `${selectedStore.code} - ${selectedStore.name}` : 'Seleccionar tienda...'}
            </span>
          </div>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0" align="end">
        <Command>
          <CommandInput placeholder="Buscar tienda..." />
          <CommandList>
            <CommandEmpty>No se encontro la tienda.</CommandEmpty>
            <CommandGroup heading="Tiendas">
              {demoStores.map((store) => (
                <CommandItem
                  key={store.id}
                  value={`${store.code} ${store.name}`}
                  onSelect={() => {
                    setSelectedStore(store)
                    setOpen(false)
                  }}
                >
                  <Check
                    className={cn(
                      'mr-2 h-4 w-4',
                      selectedStore?.id === store.id ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                  <div className="flex flex-col">
                    <span className="font-medium">{store.code} - {store.name}</span>
                    <span className="text-xs text-muted-foreground">Region: {store.region}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
