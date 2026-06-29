import React from 'react';
import IssueDrawerContent from '../../components/shared/drawers/IssueDrawerContent';

// Defines the shape of any drawer content component
export interface DrawerContentProps {
  payload: any;
  onAction?: (actionId: string, data?: any) => void;
}

export class DrawerRegistry {
  private static registry: Map<string, React.FC<DrawerContentProps>> = new Map();

  static register(type: string, component: React.FC<DrawerContentProps>) {
    this.registry.set(type, component);
  }

  static get(type: string): React.FC<DrawerContentProps> | null {
    return this.registry.get(type) || null;
  }
}

// Pre-register known components
DrawerRegistry.register('issue', IssueDrawerContent);
