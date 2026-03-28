import { Icon } from "../ui/icon";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarGroupLabel,
  SidebarSeparator,
  SidebarFooter,
} from "../ui/sidebar";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "../ui/collapsible";
import { Link, useLocation } from "react-router-dom";

import { Sidebar, SidebarContent, SidebarHeader, useSidebar } from "../ui/sidebar";
const LeftMenu = () => {
    const location = useLocation();
    const { isMobile, setOpenMobile } = useSidebar();

    const handleLinkClick = () => {
        if (isMobile) {
            setOpenMobile(false);
        }
    };
    
    const menuContent=[
        {
            title: "Dashboard",
            icon: "dashboard",
            href: "/dashboard",
        },
        {
            title: "Token",
            icon: "token",
            subMenu: [
                {
                    title: "Token Creator",
                    icon: "token",
                    href: "/token-creator",
                },
                {
                    title: "Token List",
                    icon: "token",
                    href: "/token-list",
                },
            ],
        },
        {
            title: "NFT",  
            icon: "nft",
            subMenu: [
                {
                    title: "NFT Collection",
                    icon: "nft",
                    href: "/nft-collection",
                },
                {
                    title: "NFT List",
                    icon: "nft",
                    href: "/nft-list",
                }
            ],
        },
       
    ]

    const footerContent=[
        {
            title: "Twitter/X",
            icon: "x",
            href: "",
        },
        {
            title: "Telegram",
            icon: "telegram",
            href: "",
        },
        
    ]

    const isActive = (href: string) => {
        return location.pathname === href;
    };
  return (
      <Sidebar collapsible="offcanvas" variant="sidebar">
       

        <SidebarContent>
          <SidebarGroup>
          <SidebarGroupLabel className="flex justify-center items-center text-2xl font-bold text-ac-green-1 my-4 ">ACW3</SidebarGroupLabel>
          <SidebarSeparator />

            
            <SidebarMenu className="p-2 sm:p-3">

                {menuContent.map((item) => (
                    <Collapsible key={item.title} className="group/collapsible mb-2" defaultOpen={item.subMenu?.some(sub => isActive(sub.href))}>
                        <SidebarMenuItem>
                            {item.href ? (
                                <SidebarMenuButton asChild className={isActive(item.href) ? "bg-ac-green-1 text-white hover:bg-ac-green-1 hover:text-white" : ""}>
                                    <Link to={item.href} onClick={handleLinkClick}>
                                        <Icon variant={item.icon as any} size="lg" alt={item.title} />
                                        <span>{item.title}</span>
                                    </Link>
                                </SidebarMenuButton>
                            ) : (
                                <CollapsibleTrigger asChild>
                                    <SidebarMenuButton className="">
                                        <Icon variant={item.icon as any} size="lg" alt={item.title} />
                                        <span>{item.title}</span>
                                    </SidebarMenuButton>
                                </CollapsibleTrigger>
                            )}
                            <CollapsibleContent>
                            {item.subMenu && (
                                <SidebarMenuSub>
                                    {item.subMenu?.map((subItem ) => (
                                        <SidebarMenuSubItem key={subItem.title}>
                                            <SidebarMenuSubButton asChild className={isActive(subItem.href) ? "bg-ac-green-1 text-white hover:bg-ac-green-1 hover:text-white" : ""}>
                                                <Link to={subItem.href} onClick={handleLinkClick}>
                                                    <span>{subItem.title}</span>
                                                </Link>
                                            </SidebarMenuSubButton>
                                        </SidebarMenuSubItem>
                                        ))}
                                    </SidebarMenuSub>
                                )}
                            </CollapsibleContent>
                        </SidebarMenuItem>
                    </Collapsible>
                ))}

                

            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>

        <SidebarFooter>
            <SidebarMenu className="p-3">
                {footerContent.map((item)=>{
                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton>
                                <Icon variant={item.icon as any} size="lg" alt={item.title} />
                                <span>{item.title}</span>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    )
                })}
            </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
    
  );
};

export default LeftMenu;
