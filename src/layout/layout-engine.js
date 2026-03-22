class LayoutEngine {
  constructor(options = {}) {
    this.maxWidth = options.maxWidth || 80;
    this.padding = 2;
  }

  layout(tables) {
    if (!tables || tables.length === 0) {
      return [];
    }

    const tableWidths = new Map();
    for (const table of tables) {
      tableWidths.set(table.name, this.calculateTableWidth(table));
    }

    const adjacency = this.buildAdjacencyList(tables);
    const sorted = this.topologicalSort(tables, adjacency);

    const positions = this.packTables(tables, tableWidths, sorted, adjacency);

    return positions;
  }

  calculateTableWidth(table) {
    let maxLen = table.name.length;
    for (const col of table.columns) {
      const colStr = `${col.name} ${col.type}`;
      if (colStr.length > maxLen) {
        maxLen = colStr.length;
      }
    }
    return maxLen + 4;
  }

  buildAdjacencyList(tables) {
    const adjacency = new Map();
    const reverseAdj = new Map();

    for (const table of tables) {
      adjacency.set(table.name, []);
      reverseAdj.set(table.name, []);
    }

    for (const table of tables) {
      for (const fk of table.foreignKeys) {
        const targets = adjacency.get(table.name) || [];
        targets.push(fk.references.table);
        adjacency.set(table.name, targets);

        const sources = reverseAdj.get(fk.references.table) || [];
        sources.push(table.name);
        reverseAdj.set(fk.references.table, sources);
      }
    }

    return { adjacency, reverseAdj };
  }

  topologicalSort(tables, { adjacency, reverseAdj }) {
    const tableMap = new Map();
    for (const table of tables) {
      tableMap.set(table.name, table);
    }

    const indegree = new Map();
    for (const table of tables) {
      indegree.set(table.name, reverseAdj.get(table.name)?.length || 0);
    }

    const queue = [];
    for (const [name, degree] of indegree) {
      if (degree === 0) {
        queue.push(name);
      }
    }

    const result = [];
    while (queue.length > 0) {
      const current = queue.shift();
      result.push(tableMap.get(current));

      for (const neighbor of adjacency.get(current) || []) {
        indegree.set(neighbor, indegree.get(neighbor) - 1);
        if (indegree.get(neighbor) === 0) {
          queue.push(neighbor);
        }
      }
    }

    return result;
  }

  packTables(tables, tableWidths, sorted, { adjacency }) {
    const positions = new Map();
    
    if (tables.length === 0) {
      return positions;
    }

    const maxTableWidth = Math.max(...Array.from(tableWidths.values()));
    const minWidth = Math.max(maxTableWidth + this.padding, 20);

    const tablesPerRow = Math.max(1, Math.floor((this.maxWidth + this.padding) / (minWidth + this.padding)));

    const rows = [];
    let currentRow = [];
    let currentRowWidth = 0;

    const dependencyMap = new Map();
    for (const table of tables) {
      dependencyMap.set(table.name, table.foreignKeys.map(fk => fk.references.table));
    }

    const remaining = [...tables];
    const positioned = new Set();

    let y = 0;
    let x = 0;

    while (remaining.length > 0) {
      let placed = false;

      for (let i = 0; i < remaining.length; i++) {
        const table = remaining[i];
        const width = tableWidths.get(table.name);

        const deps = dependencyMap.get(table.name) || [];
        const depsSatisfied = deps.every(dep => positioned.has(dep));

        if (currentRow.length < tablesPerRow && currentRowWidth + width + this.padding <= this.maxWidth) {
          positions.set(table.name, { x, y });
          positioned.add(table.name);
          currentRow.push(table);
          currentRowWidth += width + this.padding;
          x += width + this.padding;
          remaining.splice(i, 1);
          placed = true;
          break;
        } else if (currentRow.length > 0 && currentRow.length < tablesPerRow) {
          const newWidth = width;
          if (newWidth <= this.maxWidth - currentRowWidth - this.padding) {
            positions.set(table.name, { x, y });
            positioned.add(table.name);
            currentRow.push(table);
            currentRowWidth += width + this.padding;
            x += width + this.padding;
            remaining.splice(i, 1);
            placed = true;
            break;
          }
        }
      }

      if (!placed && currentRow.length > 0) {
        y += this.getMaxTableHeight(currentRow) + 3;
        x = 0;
        currentRow = [];
        currentRowWidth = 0;
      } else if (!placed && remaining.length > 0) {
        const table = remaining.shift();
        const width = tableWidths.get(table.name);
        if (width > this.maxWidth) {
          positions.set(table.name, { x: 0, y });
        } else {
          positions.set(table.name, { x: 0, y });
        }
        positioned.add(table.name);
        y += this.getTableHeight(table) + 3;
      }
    }

    return positions;
  }

  getTableHeight(table) {
    return 3 + table.columns.length + 1;
  }

  getMaxTableHeight(tables) {
    return Math.max(...tables.map(t => this.getTableHeight(t)));
  }
}

module.exports = { LayoutEngine };
