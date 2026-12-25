import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import * as KeycapsReact from "./index.js";

const COMPONENT_STATUS_PATH = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../../docs/component-status.md",
);

/** Non-component runtime values exported from `packages/react/src/index.ts`. */
const NON_COMPONENT_EXPORTS = new Set(["iconNames"]);

/**
 * Compound subcomponents and companion helpers documented under their parent
 * component's row in `docs/component-status.md`.
 */
const COMPOUND_SUBCOMPONENTS: Record<string, string> = {
  AppShellBody: "AppShell",
  AppShellFooter: "AppShell",
  AppShellHeader: "AppShell",
  AppShellMain: "AppShell",
  AppShellNav: "AppShell",
  AppShellNavGroup: "AppShell",
  AppShellNavLink: "AppShell",
  AppShellNavMeta: "AppShell",
  AppShellNavTrigger: "AppShell",
  AppShellSidebar: "AppShell",
  CardBody: "Card",
  CardDescription: "Card",
  CardFooter: "Card",
  CardHeader: "Card",
  CardLink: "Card",
  CardTitle: "Card",
  CodeToken: "CodeBlock",
  DataTableBody: "DataTable",
  DataTableCell: "DataTable",
  DataTableColumnHeader: "DataTable",
  DataTableFoot: "DataTable",
  DataTableHead: "DataTable",
  DataTableRow: "DataTable",
  DataTableRowHeader: "DataTable",
  DescriptionDetails: "DescriptionList",
  DescriptionListItem: "DescriptionList",
  DescriptionTerm: "DescriptionList",
  PopoverTrigger: "Popover",
  StatusIcon: "Icon",
};

function isReactComponent(value: unknown): boolean {
  if (typeof value === "function") return true;
  if (typeof value === "object" && value !== null && "$$typeof" in value) {
    return typeof (value as { $$typeof: unknown }).$$typeof === "symbol";
  }
  return false;
}

function parseFirstColumnCells(markdown: string, heading: string): string[] {
  const start = markdown.indexOf(heading);
  if (start < 0) {
    throw new Error(`Missing section heading ${JSON.stringify(heading)} in docs/component-status.md`);
  }

  const afterHeading = markdown.slice(start + heading.length);
  const nextHeadingOffset = afterHeading.search(/\n#{1,6}\s/);
  const section = nextHeadingOffset >= 0 ? afterHeading.slice(0, nextHeadingOffset) : afterHeading;

  const tableLines = section
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith("|"));

  // Skip header row and markdown separator row (`| --- | ... |`).
  return tableLines.slice(2).map((line) => {
    const cells = line.split("|").map((cell) => cell.trim());
    return cells[1] ?? "";
  });
}

describe("docs/component-status.md stays in sync with packages/react/src/index.ts", () => {
  const markdown = readFileSync(COMPONENT_STATUS_PATH, "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const runtimeExports = Object.entries(KeycapsReact);
  const runtimeExportNames = new Set(runtimeExports.map(([name]) => name));

  it("accounts for every runtime export from packages/react/src/index.ts", () => {
    for (const name of NON_COMPONENT_EXPORTS) {
      expect(runtimeExportNames.has(name), `stale non-component allowlist entry: ${name}`).toBe(
        true,
      );
    }

    for (const [subcomponent, parent] of Object.entries(COMPOUND_SUBCOMPONENTS)) {
      expect(
        runtimeExportNames.has(subcomponent),
        `stale compound subcomponent entry: ${subcomponent}`,
      ).toBe(true);
      expect(
        runtimeExportNames.has(parent),
        `compound subcomponent ${subcomponent} references missing parent ${parent}`,
      ).toBe(true);
    }

    const exportedComponents = runtimeExports
      .filter(([name]) => !NON_COMPONENT_EXPORTS.has(name))
      .map(([name, value]) => {
        expect(
          /^[A-Z]/.test(name) && isReactComponent(value),
          `unexpected non-component runtime export ${name} in packages/react/src/index.ts`,
        ).toBe(true);
        return name;
      });

    const expectedDocumented = exportedComponents
      .filter((name) => !(name in COMPOUND_SUBCOMPONENTS))
      .sort();

    const documentedRows = parseFirstColumnCells(markdown, "# Component status");
    const uniqueDocumented = [...new Set(documentedRows)].sort();

    expect(
      documentedRows.length,
      "duplicate component rows in docs/component-status.md",
    ).toBe(uniqueDocumented.length);
    expect(uniqueDocumented).toEqual(expectedDocumented);
  });

  it("lists the exact same component set in the Delivery modes table", () => {
    const statusComponents = parseFirstColumnCells(markdown, "# Component status").sort();
    const deliveryComponents = parseFirstColumnCells(markdown, "## Delivery modes")
      .flatMap((cell) => cell.split(",").map((name) => name.trim()))
      .filter(Boolean);
    const uniqueDelivery = [...new Set(deliveryComponents)].sort();

    expect(
      deliveryComponents.length,
      "duplicate components in Delivery modes table of docs/component-status.md",
    ).toBe(uniqueDelivery.length);
    expect(uniqueDelivery).toEqual(statusComponents);
  });
});
