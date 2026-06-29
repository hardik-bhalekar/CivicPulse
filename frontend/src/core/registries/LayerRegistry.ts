export interface LayerMetadata {
  id: string;
  name: string;
  priority: number;
  dependencies?: string[];
  lazyLoadUrl?: string; // If layer data needs to be fetched
}

export class LayerRegistry {
  private static layers: Map<string, LayerMetadata> = new Map();

  static register(layer: LayerMetadata) {
    this.layers.set(layer.id, layer);
  }

  static get(id: string): LayerMetadata | undefined {
    return this.layers.get(id);
  }

  static getAll(): LayerMetadata[] {
    return Array.from(this.layers.values()).sort((a, b) => b.priority - a.priority);
  }
}

// Pre-register standard system layers
LayerRegistry.register({ id: 'issues', name: 'Critical Issues', priority: 100 });
LayerRegistry.register({ id: 'predictions', name: 'AI Forecasts', priority: 90 });
LayerRegistry.register({ id: 'weather', name: 'Weather Radar', priority: 50 });
LayerRegistry.register({ id: 'departments', name: 'Department Coverage', priority: 70 });
