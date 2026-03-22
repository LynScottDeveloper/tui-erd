class LayoutEngine {
  constructor(options = {}) {
    this.maxWidth = options.maxWidth || 80;
    this.horizontalGap = 10;
    this.verticalGap = 3;
  }

  layout(tables) {
    if (!tables || tables.length === 0) {
      return [];
    }

    const layers = this.assignLayers(tables);
    const positions = this.placeTables(tables, layers);

    return positions;
  }

  calculateTableWidth(table) {
    let maxLen = table.name.length;
    for (const col of table.columns) {
      let colStr = col.name;
      const isFK = table.foreignKeys.some(fk => fk.column === col.name);
      if (isFK) {
        colStr += ' (FK)';
      }
      if (colStr.length > maxLen) {
        maxLen = colStr.length;
      }
    }
    return Math.max(maxLen, 10);
  }

  assignLayers(tables) {
    const incoming = new Map(tables.map(t => [t.name, []]));
    const outgoing = new Map(tables.map(t => [t.name, []]));

    for (const table of tables) {
      for (const fk of table.foreignKeys) {
        outgoing.get(table.name).push(fk.references.table);
        incoming.get(fk.references.table).push(table.name);
      }
    }

    const layers = new Map();
    const placed = new Set();
    let layer = 0;

    while (placed.size < tables.length) {
      const currentLayer = [];

      for (const table of tables) {
        if (placed.has(table.name)) continue;
        const deps = incoming.get(table.name);
        const allDepsPlaced = deps.every(d => placed.has(d));
        if (allDepsPlaced) {
          currentLayer.push(table.name);
        }
      }

      if (currentLayer.length === 0) {
        for (const table of tables) {
          if (!placed.has(table.name)) {
            currentLayer.push(table.name);
            break;
          }
        }
      }

      for (const name of currentLayer) {
        layers.set(name, layer);
        placed.add(name);
      }

      layer++;
    }

    return layers;
  }

  placeTables(tables, layers) {
    const positions = new Map();
    const tableWidths = new Map(tables.map(t => [t.name, this.calculateTableWidth(t)]));

    const layerGroups = new Map();
    for (const [name, layer] of layers) {
      if (!layerGroups.has(layer)) {
        layerGroups.set(layer, []);
      }
      layerGroups.get(layer).push(name);
    }

    const maxLayer = Math.max(...layers.values());
    let currentY = 0;

    for (let l = 0; l <= maxLayer; l++) {
      const names = layerGroups.get(l) || [];
      let currentX = 0;
      let maxHeight = 0;

      for (const name of names) {
        const table = tables.find(t => t.name === name);
        if (table) {
          maxHeight = Math.max(maxHeight, this.getTableHeight(table));
        }
      }

      for (const name of names) {
        const width = tableWidths.get(name);
        positions.set(name, { x: currentX, y: currentY });
        currentX += width + this.horizontalGap;
      }

      currentY += maxHeight + this.verticalGap;
    }

    return positions;
  }

  getTableHeight(table) {
    return 3 + table.columns.length + 1;
  }
}

module.exports = { LayoutEngine };
