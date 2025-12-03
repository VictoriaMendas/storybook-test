export interface MenuItem {
  label: string;
  icon?: React.ReactNode;
  children?: MenuItem[];
}

export interface SidebarMenuProps {
  open: boolean;
  items: MenuItem[];
  onClose: () => void;
  onToggle: () => void;
}
