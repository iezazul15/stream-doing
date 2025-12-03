import LogoArea from "@/components/header/LogoArea";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { ChevronRight } from "lucide-react";

// lucide-react icon imports
import {
  Award,
  BarChart3,
  Building,
  Gift,
  History,
  Home,
  IdCard,
  Landmark,
  Mic,
  Settings,
  Shield,
  Target,
  Users,
  Video,
  Wallet,
} from "lucide-react";

const items = [
  {
    title: "Dashboard",
    url: "#",
    icon: Home,
  },
  {
    title: "Host",
    url: "#",
    icon: Mic,
  },
  {
    title: "Users",
    url: "#",
    icon: Users,
  },
  {
    title: "Agencies",
    url: "#",
    icon: Building,
  },
  {
    title: "Coin Management",
    url: "#",
    icon: Wallet,
  },
  {
    title: "Transaction History",
    url: "#",
    icon: History,
  },
  {
    title: "Live Streams",
    url: "#",
    icon: Video,
  },
  {
    title: "Moderation",
    url: "#",
    icon: Shield,
  },
  {
    title: "Analytics",
    url: "#",
    icon: BarChart3,
  },
  {
    title: "Finance",
    url: "#",
    icon: Landmark,
  },
  {
    title: "PK Masters",
    url: "#",
    icon: Award,
  },
  {
    title: "Kyc Centre",
    url: "#",
    icon: IdCard,
  },
  {
    title: "Salary Target",
    url: "#",
    icon: Target,
  },
  {
    title: "Gifts & Assets",
    url: "#",
    icon: Gift,
  },
  {
    title: "Settings",
    url: "#",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  return (
    <Sidebar>
      <SidebarContent className="bg-white">
        <div className="px-2 py-4">
          <LogoArea />
        </div>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton size="lg" asChild>
                    <a href="#">
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="bg-white">
        <div className="w-full flex justify-between items-center p-2 text-muted-foreground text-md cursor-pointer">
          <a href="#">Data Store</a>
          <ChevronRight />
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
