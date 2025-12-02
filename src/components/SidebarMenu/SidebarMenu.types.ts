export interface MenuItem {
  label: string;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  open: boolean;
  items: MenuItem[];
  onClose: () => void;
}
