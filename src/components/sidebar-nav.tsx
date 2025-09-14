'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  Anchor,
  Bot,
  BrainCircuit,
  CodeXml,
  Footprints,
  List,
  ServerCog,
  Settings2,
  Sparkles,
  Syringe,
  Wand2,
  Rocket
} from 'lucide-react';
import { Logo } from '@/components/icons';
import Link from 'next/link';

const menuItems = [
  { href: '/welcome', label: 'Panduan', icon: Rocket },
  { href: '/auto-hook', label: 'Auto Hooking', icon: Anchor },
  { href: '/tracer', label: 'Tracer', icon: Footprints },
  { href: '/enum-generator', label: 'Enum Generation', icon: List },
  { href: '/rva-trigger', label: 'RVA Trigger', icon: ServerCog },
  { href: '/modification', label: 'Modification Methods', icon: Wand2 },
  { href: '/injection', label: 'Injection', icon: Syringe },
];

const aiMenuItems = [
    { href: '/code-generator', label: 'Code Generation', icon: CodeXml },
    { href: '/ai-agent', label: 'AI Cheat Agent', icon: BrainCircuit },
]

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Logo className="w-8 h-8 text-primary" />
          <h1 className="text-xl font-semibold font-headline">RE:Flex</h1>
        </div>
      </SidebarHeader>
      <SidebarMenu className="flex-1 p-2">
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href}>
              <SidebarMenuButton
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
                asChild
              >
                <div>
                  <item.icon />
                  <span>{item.label}</span>
                </div>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
        <SidebarSeparator className="my-2"/>
         {aiMenuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href}>
              <SidebarMenuButton
                isActive={pathname === item.href}
                tooltip={{ children: item.label, side: 'right' }}
                asChild
              >
                <div>
                  <item.icon />
                  <span>{item.label}</span>
                </div>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
      <SidebarFooter>
        <SidebarMenu className='p-2'>
            <SidebarMenuItem>
                <SidebarMenuButton>
                    <Settings2 />
                    <span>Settings</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </>
  );
}
