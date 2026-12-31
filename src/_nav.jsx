/**
 * Sidebar Navigation Configuration
 *
 * Defines the structure and content of the sidebar navigation menu.
 * Supports multiple navigation component types from CoreUI React:
 * - CNavItem: Single navigation link
 * - CNavGroup: Collapsible group of links
 * - CNavTitle: Section title/divider
 *
 * @module _nav
 */

import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBug,
  cilCalculator,
  cilChartPie,
  cilDescription,
  cilExternalLink,
  cilLockLocked,
  cilNotes,
  cilPuzzle,
  cilSpeedometer,
  cilStar,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'


/**
 * Navigation menu structure array
 *
 * @type {Array<Object>}
 * @property {React.ComponentType} component - CoreUI nav component (CNavItem, CNavGroup, CNavTitle)
 * @property {string} name - Display text for the nav item
 * @property {string} [to] - Internal route path (for CNavItem with routing)
 * @property {string} [href] - External URL (for CNavItem with external links)
 * @property {React.ReactNode} [icon] - Icon element to display
 * @property {Object} [badge] - Optional badge configuration
 * @property {string} badge.color - Badge color (info, danger, success, etc.)
 * @property {string} badge.text - Badge text content
 * @property {Array<Object>} [items] - Child items for CNavGroup
 *
 * @example
 * // Simple navigation item
 * {
 *   component: CNavItem,
 *   name: 'Dashboard',
 *   to: '/dashboard',
 *   icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
 * }
 *
 * @example
 * // Navigation group with children
 * {
 *   component: CNavGroup,
 *   name: 'Components',
 *   icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
 *   items: [
 *     {
 *       component: CNavItem,
 *       name: 'Cards',
 *       to: '/components/cards',
 *     },
 *   ],
 * }
 *
 * @example
 * // Section title
 * {
 *   component: CNavTitle,
 *   name: 'UI Elements',
 * }
 */
const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    badge: {
      color: 'info',
      text: 'NEW',
    },
  },
  {
    component: CNavTitle,
    name: 'Store Management',
  },
  {
    component: CNavGroup,
    name: 'Medicine Management',
    to: '/charts',
    icon: <CIcon icon={cilChartPie} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Medicine List',
        to: '/pharmacy/medicines',
      },
         {
        component: CNavItem,
        name: 'Add Medicine',
        to: '/pharmacy/medicines/add',
      },

        {
        component: CNavItem,
        name: 'Categories ',
        to: '/pharmacy',
      },
        {
        component: CNavItem,
        name: 'Manufacturers',
        to: '/',
      },
        {
        component: CNavItem,
        name: 'Units',
        to: '/components/units',
      },
    ],
  },
  {
    component: CNavGroup, 
    name: 'Inventory Management',
    to: '/components',
    icon: <CIcon icon={cilPuzzle} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Current Stock',
        to: '/components/current-stock',
      },
         {
        component: CNavItem,
        name: 'Batch Management',
        to: '/components/batch-management',
      },
         {
        component: CNavItem,
        name: 'Stock Adjustment',
        to: '/components/stock-adjustment',
      },
         {
        component: CNavItem,
        name: 'Stock Ledger',
        to: '/components/stock-ledger',
      },
         {
        component: CNavItem,
        name: 'Low Stock',
        to: '/components/low-stock',
      },
      
         {
        component: CNavItem,
        name: 'Expiry Medicines',
        to: '/components/expiry-medicines',
      },

    ],
  },
  {
    component: CNavGroup,
    name: 'Purchase Management',
    icon: <CIcon icon={cilNotes} customClassName="nav-icon" />,
    items: [
      
      {
        component: CNavItem,
        name: 'Create Purchase',
        to: '/forms/add-purchase',
      },
        {
        component: CNavItem,
        name: 'Purchase List',
        to: '/forms/purchase-list',
      },
        {
        component: CNavItem,
        name: 'Purchase Return',
        to: '/forms/purchase-return',
      },
    ],
  },
  {
    component: CNavGroup,
    name: 'Sales & Billing',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'New Sale / POS Billing',
        to: '/icons/new-sell',
      },
            {
        component: CNavItem,
        name: 'Sales List',
        to: '/icons/sales-list',
      },
            {
        component: CNavItem,
        name: 'sales-return',
        to: '/icons/hold-bills',
      },
 
   
    ],
  },

  {
    component: CNavGroup,
    name: 'Supplier Management',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Supplier List',
        to: '/pharmacy/stores',
      },
            {
        component: CNavItem,
        name: 'Add Supplier',
        to: '/pharmacy/stores/add',
      },
 
   
    ],
  },

  {
    component: CNavGroup,
    name: 'Accounts & Expenses',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Payments',
        to: '/icons/payents',
      },
            {
        component: CNavItem,
        name: 'Expenses',
        to: '/icons/expenses',
      },
 
   
    ],
  },
  {
    component: CNavGroup,
    name: 'Reports',
    icon: <CIcon icon={cilStar} customClassName="nav-icon" />,
    items: [
      {
        component: CNavItem,
        name: 'Sales Report',
        to: '/icons/sales-report',
      },
            {
        component: CNavItem,
        name: 'Profit & Loss',
        to: '/icons/profit-loss',
      },
             {
        component: CNavItem,
        name: 'GST Report',
        to: '/icons/gst-report',
      },
    
    ],
  },

  {
    component: CNavGroup,
    name: 'User Management',
    to: '/widgets',
    icon: <CIcon icon={cilCalculator} customClassName="nav-icon" />,
    badge: {
      color: 'info',
      text: 'NEW',
    },

     items: [
      {
        component: CNavItem,
        name: 'Users',
        to: '/',
      },
            {
        component: CNavItem,
        name: 'Roles',
        to: '/',
      },
      {
        component: CNavItem,
        name: 'Permissions',
        to: '/',
      },
    
    ],

  },
 
]

export default _nav
