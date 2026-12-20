'use client'

import { Collapsible } from '@base-ui/react/collapsible'
import { ChevronDown, MoreHorizontal, Settings2, User } from 'lucide-react'

import { cn } from '@/lib/utils'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
  useSidebar,
} from '@/components/ui/sidebar'
import type { Module } from '@/features/app-shell/erp-types'
import { useAuth } from '@/features/core/authentication/hooks/use-auth'

export type AppSidebarProps = {
  modules: Module[]
  submodules: Record<string, string[]>
  activeView: 'workspace' | 'settings' | 'profile'
  activeModule: string
  activeSubmodule: string
  expandedModule: string | null
  onExpandedModuleChange: (moduleId: string | null) => void
  onSelectModule: (moduleId: string) => void
  onSelectSubmodule: (moduleId: string, submodule: string) => void
  onOpenSettings: () => void
  onOpenProfile: () => void
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  return name.slice(0, 2).toUpperCase() || 'AM'
}

export function AppSidebar({
  modules,
  submodules,
  activeView,
  activeModule,
  activeSubmodule,
  expandedModule,
  onExpandedModuleChange,
  onSelectModule,
  onSelectSubmodule,
  onOpenSettings,
  onOpenProfile,
}: AppSidebarProps) {
  const { isMobile, setOpenMobile, state } = useSidebar()
  const { viewer } = useAuth()
  const isCollapsed = state === 'collapsed' && !isMobile

  const userName = viewer?.profile.displayName?.trim() || 'Alex Morgan'
  const userEmail = viewer?.identity.email?.trim() || 'alex@northstar.co'
  const userInitials = getInitials(userName)

  const closeMobile = () => {
    if (isMobile) setOpenMobile(false)
  }

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="gap-3 pb-2">
        <div className="flex h-10 items-center gap-2 px-1 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0">
          <div className="grid size-6 shrink-0 -rotate-6 grid-cols-2 grid-rows-2 gap-0.5" aria-hidden="true">
            <span className="rounded-[2px] bg-primary" />
            <span className="rounded-tr-[5px] rounded-bl-[2px] bg-primary/70" />
            <span className="rounded-tl-[2px] rounded-br-[5px] bg-primary/50" />
            <span className="rounded-[2px] bg-primary/85" />
          </div>
          <span className="text-[19px] font-bold tracking-tight text-foreground group-data-[collapsible=icon]:hidden">
            nexora
          </span>
          <span className="-ml-1 mt-0.5 text-[9px] font-bold tracking-wider text-muted-foreground group-data-[collapsible=icon]:hidden">
            ERP
          </span>
        </div>

        <button
          type="button"
          className="flex h-12 w-full cursor-pointer items-center gap-2.5 rounded-lg border border-border bg-card px-2 text-left transition-colors hover:bg-secondary group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
          aria-label="Active workspace: Northstar Group"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-md bg-[#303849] text-xs font-bold text-white">
            N
          </span>
          <span className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
            <b className="block truncate text-[12px] font-semibold text-foreground">Northstar Group</b>
            <small className="block truncate text-[10px] text-muted-foreground">Enterprise workspace</small>
          </span>
          <ChevronDown className="size-3.5 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
        </button>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {modules.map((item) => {
                const Icon = item.icon
                const childItems = submodules[item.id] ?? []
                const isActiveModule = activeView === 'workspace' && activeModule === item.id
                const isExpanded = expandedModule === item.id && childItems.length > 0 && !isCollapsed

                if (childItems.length === 0) {
                  return (
                    <SidebarMenuItem key={item.id}>
                      <SidebarMenuButton
                        isActive={isActiveModule}
                        aria-label={isCollapsed ? item.label : undefined}
                        title={isCollapsed ? item.label : undefined}
                        onClick={() => {
                          onSelectModule(item.id)
                          closeMobile()
                        }}
                      >
                        <Icon />
                        <span className="flex-1 group-data-[collapsible=icon]:hidden">{item.label}</span>
                        {item.id === 'overview' && (
                          <span
                            className="size-1.5 shrink-0 rounded-full bg-primary group-data-[collapsible=icon]:hidden"
                            aria-hidden="true"
                          />
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                }

                return (
                  <Collapsible.Root
                    key={item.id}
                    open={isExpanded}
                    onOpenChange={(open) => onExpandedModuleChange(open ? item.id : null)}
                    render={<SidebarMenuItem />}
                  >
                    <Collapsible.Trigger
                      render={
                        <SidebarMenuButton
                          isActive={isActiveModule}
                          aria-label={isCollapsed ? item.label : undefined}
                          title={isCollapsed ? item.label : undefined}
                          onClick={() => {
                            if (isCollapsed) {
                              onSelectModule(item.id)
                              closeMobile()
                            }
                          }}
                        />
                      }
                    >
                      <Icon />
                      <span className="flex-1 group-data-[collapsible=icon]:hidden">{item.label}</span>
                      <ChevronDown
                        className={cn(
                          'size-3.5! shrink-0 text-muted-foreground transition-transform duration-150 group-data-[collapsible=icon]:hidden',
                          isExpanded && 'rotate-180',
                        )}
                      />
                    </Collapsible.Trigger>

                    <Collapsible.Panel>
                      <SidebarMenuSub aria-label={`${item.label} submodules`}>
                        {childItems.map((submodule, index) => {
                          const isActiveSub =
                            isActiveModule &&
                            (activeSubmodule === submodule || (!activeSubmodule && index === 0))
                          return (
                            <SidebarMenuSubItem key={submodule}>
                              <SidebarMenuSubButton
                                isActive={isActiveSub}
                                onClick={() => {
                                  onSelectSubmodule(item.id, submodule)
                                  closeMobile()
                                }}
                              >
                                <span className="truncate">{submodule}</span>
                                {submodule === 'Purchase requests' && (
                                  <SidebarMenuBadge>3</SidebarMenuBadge>
                                )}
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          )
                        })}
                      </SidebarMenuSub>
                    </Collapsible.Panel>
                  </Collapsible.Root>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator className="mb-1" />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={activeView === 'settings'}
              aria-label={isCollapsed ? 'Settings' : undefined}
              title={isCollapsed ? 'Settings' : undefined}
              onClick={() => {
                onOpenSettings()
                closeMobile()
              }}
            >
              <Settings2 />
              <span className="flex-1 group-data-[collapsible=icon]:hidden">Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              isActive={activeView === 'profile'}
              aria-label={isCollapsed ? 'Profile' : undefined}
              title={isCollapsed ? 'Profile' : undefined}
              onClick={() => {
                onOpenProfile()
                closeMobile()
              }}
            >
              <User />
              <span className="flex-1 group-data-[collapsible=icon]:hidden">Profile</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>

        <SidebarSeparator className="my-1" />

        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              aria-label={`Open ${userName} profile`}
              title={isCollapsed ? `${userName} (${userEmail})` : undefined}
              onClick={() => {
                onOpenProfile()
                closeMobile()
              }}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">
                {userInitials}
              </span>
              <span className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden">
                <b className="block truncate text-[12px] font-semibold text-foreground">{userName}</b>
                <small className="block truncate text-[10.5px] text-muted-foreground">{userEmail}</small>
              </span>
              <MoreHorizontal className="size-4! shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
