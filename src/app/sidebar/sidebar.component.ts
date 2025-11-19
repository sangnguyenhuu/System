// src/app/sidebar/sidebar.component.ts
import { Component, ElementRef } from '@angular/core';

interface MenuItem {
  label: string;
  icon?: string;
  route?: string;
  submenu?: MenuItem[];
  expanded?: boolean;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  menuItems: MenuItem[] = [
    {
      label: 'SYSTEM',
      icon: 'settings',
      submenu: [
        { label: 'Quản lý tài khoản', icon: 'person' },
        { label: 'Thông báo', icon: 'notifications' },
        { label: 'Change pass', icon: 'lock' },
        { label: 'Logout', icon: 'logout' },
        { label: 'Exit', icon: 'power_settings_new' }
      ]
    },
    {
      label: 'MASTER FILE',
      icon: 'folder',
      submenu: [
        { label: 'Part Information', icon: 'info' },
        { label: 'Cycletime Standard', icon: 'timer' },
        { label: 'Update Sequency', icon: 'update' },
        { label: 'Die Information', icon: 'build' },
        { label: 'Hotrunner', icon: 'whatshot' },
        { label: 'Quality Information', icon: 'verified' },
        { label: 'Machine', icon: 'precision_manufacturing' },
        { label: 'Chuck', icon: 'handyman' },
        { label: 'Equipment Information', icon: 'construction' },
        { label: 'Auto Information', icon: 'smart_toy' },
        { label: 'ISO Information', icon: 'verified_user' },
        { label: 'PI and Production', icon: 'factory' }
      ]
    },
    {
      label: 'PRODUCTION',
      icon: 'precision_manufacturing',
      submenu: [
        { label: 'Input Data', icon: 'input' },
        { label: 'Input Data New', icon: 'note_add' },
        { label: 'Job Control', icon: 'assignment' },
        { label: 'NG Part', icon: 'error' },
        { label: 'Data Input History', icon: 'history' },
        { label: 'MC stop time history', icon: 'pause_circle' },
        { label: 'Visualize Control ', icon: 'visibility' },
        { label: 'Visualize Control New', icon: 'visibility' },
        { label: 'Production Result', icon: 'bar_chart' },
        { label: 'Monthly Prod Result', icon: 'calendar_month' },
        { label: 'Loss Time OPR-OPRA', icon: 'schedule' },
        { label: 'OP Control ', icon: 'manage_accounts' },
        { label: 'Update MOR Target', icon: 'update' }
      ]
    },
    {
      label: 'DANDORI',
      icon: 'event_note',
      submenu: [
        { label: 'Dandori Plan', icon: 'calendar_today' },
        { label: 'Dandori Board ', icon: 'dashboard' },
        { label: 'Dandori History', icon: 'history' }
      ]
    },
    {
      label: 'QC GROUP',
      icon: 'check_circle',
      submenu: [
        {
          label: 'Quản lý hàng RCRW',
          icon: 'inventory',
          submenu: [
            { label: 'QC Input', icon: 'input', route: '/qc/rcrw/qc-input' },
            { label: 'Help Input', icon: 'help', route: '/qc/rcrw/help-input' },
            { label: 'Hàng xem xét', icon: 'visibility', route: '/qc/rcrw/review-items' },
            { label: 'Update DSS', icon: 'update', route: '/qc/rcrw/update-dss' },
            { label: 'Update Part Info', icon: 'info', route: '/qc/rcrw/update-part-info' },
            { label: 'Xuất file', icon: 'download', route: '/qc/rcrw/export-file' }
          ]
        },
        { label: 'Assy Return', icon: 'keyboard_return', route: '/qc/assy-return' }
      ]
    },
    {
      label: 'STOCK CONTROL',
      icon: 'inventory_2',
      submenu: [
        { label: 'Import MinMax Stock', icon: 'upload_file' },
        { label: 'Part Status Update', icon: 'update' },
        { label: 'Visualize', icon: 'visibility' }
      ]
    },
    {
      label: 'PROD PROGRESS',
      icon: 'trending_up',
      submenu: [
        { label: 'Machine Status', icon: 'memory' },
        { label: 'Prod Progress', icon: 'show_chart' },
        { label: 'Machine Data', icon: 'storage' }
      ]
    },
    {
      label: 'DELIVERY',
      icon: 'local_shipping',
      submenu: [
        { label: 'Empty Box Supply', icon: 'inventory' }
      ]
    }
  ];

  constructor(private el: ElementRef) {}
  
  toggleSubmenu(item: MenuItem): void {
  if (item.submenu) {
    item.expanded = !item.expanded;

    
       }
    }
}