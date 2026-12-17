/**
 * docs/styling/1-styling/2-components/_components.tsx
 * Catalog, interactive workbenches, and TypeScript reference for Styling components.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { componentTsDocs } from "../../../../dist/cache/component-tsdocs.js";
import { componentNotes } from "./_demos/notes.js";
import blockApi from "../../../../../docs/dist/cache/blocks-api.json" with { type: "json" };
import { DocsMd, DocsRichBlock } from "@terra-symposium/docs";
import type { RichBlock } from "@terra-symposium/docs";

// COMPONENTS
import * as React from "react";

// DATA
import * as UI from "../../../../src/components/ui/index.js";

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

/**
 * Component slugs generated from the public Styling API reference.
 */
type CompSlug = keyof typeof componentTsDocs;
type BlockSlug = keyof typeof blockApi;
export const COMPONENTS_SLUG = "styling/1-styling/2-components";
export const BLOCK_SLUG = `${COMPONENTS_SLUG}/block`;

/*//////////////////////////////////////////////////
CONFIG
//////////////////////////////////////////////////*/

const NUMBER_REGEX = /number/;

const GRID_GAP_3_CLASS = "grid gap-3";

const BLOCK_GROUPS = [
  { title: "Markdown", ids: ["frontmatter", "prose", "lists-and-links"] },
  { title: "Content", ids: ["code", "tables", "diagrams", "asides", "images", "math"] },
  { title: "Interactive", ids: ["tabs", "accordions", "quiz"] },
  { title: "Extensions", ids: ["embeds-and-custom-blocks", "typescript-docs"] },
] as const;
const BLOCK_TITLES: Partial<Record<BlockSlug, string>> = {
  frontmatter: "Frontmatter",
  prose: "Prose",
  "lists-and-links": "Lists and links",
  code: "Code",
  tables: "Tables",
  diagrams: "Diagrams",
  tabs: "Tabs",
  accordions: "Accordions",
  asides: "Asides",
  images: "Images",
  math: "Math",
  "embeds-and-custom-blocks": "Embeds and custom blocks",
  quiz: "Quiz",
  "typescript-docs": "TypeScript docs",
};

const GROUP_ORDER = [
  "Actions and forms",
  "Content and feedback",
  "Menus and overlays",
  "Navigation and layout",
  "Data and composition",
] as const;
const COMP_GROUPS = new Map(
  GROUP_ORDER.map(
    (g) =>
      [
        g,
        Object.entries(componentTsDocs)
          .filter(([, docs]) => docs.group === g)
          .map(([slug, docs]) => ({ slug, title: docs.title })),
      ] as const,
  ),
);
const NON_DISPLAY_PROPS = new Set([
  "children",
  "className",
  "style",
  "key",
  "ref",
]);
const APPEARANCE_PROPS = new Set([
  "variant",
  "size",
  "rounded",
  "shape",
  "orientation",
  "direction",
  "layout",
  "side",
  "align",
  "placement",
  "density",
  "disabled",
  "loading",
  "scrollable",
  "showClose",
  "showCloseButton",
  "showIcon",
  "compact",
  "inset",
  "fullWidth",
  "selected",
  "width",
  "height",
  "rows",
  "cols",
  "columns",
  "gap",
  "maxRows",
]);
const CONTROL_GRID_CLASS = "grid gap-4 sm:grid-cols-2";
/**
 * Authored previews and copyable snippets, keyed by their file slug.
 */
const DEMO_REGISTRY = Object.fromEntries(
  Object.entries(
    import.meta.glob<{
      default: React.ComponentType<{
        variant?: string;
        triggerVariant?: string;
        selection?: "none" | "surface" | "line";
        showCopyButtons?: boolean;
        showHeaders?: boolean;
        showFooters?: boolean;
        showLineNumbers?: boolean;
      }>;
      exampleCode: string;
    }>("./_demos/*.tsx", { eager: true }),
  ).map(([path, module]) => [
    path.slice(path.lastIndexOf("/") + 1, -4),
    { Preview: module.default, code: module.exampleCode },
  ]),
) as Record<
  CompSlug,
  {
    Preview: React.ComponentType<{
      variant?: string;
      triggerVariant?: string;
      selection?: "none" | "surface" | "line";
      showCopyButtons?: boolean;
      showHeaders?: boolean;
      showFooters?: boolean;
      showLineNumbers?: boolean;
    }>;
    code: string;
  }
>;

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * A compact index; interactive examples and API details live on each component page.
 *
 * @return Searchable links grouped by component purpose.
 */
export function ComponentCatalog({ base: baseProp = "/" }: { base?: string } = {}): React.JSX.Element {
  const [query, setQuery] = React.useState("");
  const [blockQuery, setBlockQuery] = React.useState("");
  const normQuery = query.trim().toLowerCase();
  const base = baseProp;
  const groups = GROUP_ORDER.map((group) => ({
    group,
    matches:
      COMP_GROUPS.get(group)?.filter((component) =>
        component.title.toLowerCase().includes(normQuery),
      ) ?? [],
  }));
  const blockGroups = BLOCK_GROUPS.map(({ title, ids }) => ({
    title,
    matches: ids.filter((slug) => {
      const entry = blockApi[slug as BlockSlug];
      return `${slug} ${entry.symbol} ${entry.useWhen}`.toLowerCase().includes(blockQuery.trim().toLowerCase());
    }).map((slug) => ({ slug, title: BLOCK_TITLES[slug as BlockSlug] ?? slug })),
  }));

  return (
    <div className="grid gap-8">
      <div className="grid max-w-md gap-2">
        <UI.Label htmlFor="component-search">Search components</UI.Label>
        <UI.Input
          id="component-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name"
        />
      </div>
      {groups.map(({ group, matches }) => {
        if (matches.length === 0) return null;
        return (
          <section key={group} className={GRID_GAP_3_CLASS}>
            <h2>{group}</h2>
            <ul
              className="grid gap-2 p-0 sm:grid-cols-2"
              style={{ listStyle: "none" }}
            >
              {matches.map((component) => (
                <li
                  key={component.slug}
                  className="min-w-0"
                  style={{ listStyle: "none" }}
                >
                  <UI.Card
                    size="sm"
                    href={`${base}${COMPONENTS_SLUG}/${component.slug}/`}
                    style={{ textDecoration: "none" }}
                  >
                    <UI.CardHeader>
                      <UI.CardTitle className="!my-0">
                        {component.title}
                      </UI.CardTitle>
                    </UI.CardHeader>
                  </UI.Card>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      {groups.every(({ matches }) => matches.length === 0) && (
        <p>No components match your search.</p>
      )}
      <div className="grid max-w-md gap-2">
        <UI.Label htmlFor="block-search">Search Docs blocks</UI.Label>
        <UI.Input id="block-search" type="search" value={blockQuery} onChange={(event) => setBlockQuery(event.target.value)} placeholder="Search blocks by name or purpose" />
      </div>
      {blockGroups.map(({ title, matches }) => matches.length ? (
        <section key={title} className={GRID_GAP_3_CLASS}>
          <h2>Docs blocks · {title}</h2>
          <ul className="grid gap-2 p-0 sm:grid-cols-2" style={{ listStyle: "none" }}>
            {matches.map((block) => <li key={block.slug} className="min-w-0" style={{ listStyle: "none" }}>
              <UI.Card size="sm" href={`${base}${BLOCK_SLUG}/${block.slug}/`} style={{ textDecoration: "none" }}>
                <UI.CardHeader><UI.CardTitle className="!my-0">{block.title}</UI.CardTitle></UI.CardHeader>
              </UI.Card>
            </li>)}
          </ul>
        </section>
      ) : null)}
    </div>
  );
}

export function BlockReference({ block: slug }: { block: BlockSlug }): React.JSX.Element {
  const entry = blockApi[slug];
  const demo = "demo" in entry ? entry.demo : undefined;
  const renderedExample = entry.renderedExample.replace(
    "/_docs/assets/0-consumer/1-authoring/2-blocks/_docs-authoring-ui.png",
    "/_docs/assets/styling/1-styling/2-components/block/images/assets/docs-authoring-ui.png",
  );
  const sourceCode = entry.code
    .replace(/^```mdx\n/, "")
    .replace(/\n```$/, "");

  return (
    <div className="flow">
      <section className="flow" aria-labelledby="block-purpose-heading">
        <h2 id="block-purpose-heading">Purpose</h2>
        <p>{entry.useWhen}</p>
        <p>{entry.summary}</p>

        <h2>Preview</h2>
        <div className="not-prose rounded-lg border border-primary-6 bg-primary-1 p-4">
          {demo ? (
            <DocsRichBlock block={demo as RichBlock} />
          ) : (
            <DocsMd markdown={renderedExample} />
          )}
        </div>

        <h2>Authoring</h2>
        <h3>Constraints</h3>
        <ul>{entry.constraints.map((item) => <li key={item}>{item}</li>)}</ul>
        <h3>Recommended</h3>
        <ul>{entry.dos.map((item) => <li key={item}>{item}</li>)}</ul>
        <h3>Avoid</h3>
        <ul>{entry.donts.map((item) => <li key={item}>{item}</li>)}</ul>
        <h3>Insert</h3>
        <ol>{entry.insertionSteps.map((item) => <li key={item}>{item}</li>)}</ol>

        <h2>API</h2>
        {entry.parameters.length ? (
          <UI.Table>
            <UI.TableHeader>
              <UI.TableRow>
                <UI.TableHead>Name</UI.TableHead>
                <UI.TableHead>Type</UI.TableHead>
                <UI.TableHead>Description</UI.TableHead>
              </UI.TableRow>
            </UI.TableHeader>
            <UI.TableBody>
              {entry.parameters.map((parameter) => (
                <UI.TableRow key={parameter.name}>
                  <UI.TableCell className="align-top"><code>{parameter.name}</code></UI.TableCell>
                  <UI.TableCell className="align-top"><code className="break-all">{parameter.type}</code></UI.TableCell>
                  <UI.TableCell className="align-top">{parameter.description || "No description supplied."}</UI.TableCell>
                </UI.TableRow>
              ))}
            </UI.TableBody>
          </UI.Table>
        ) : <p>No parameters are documented for this block.</p>}

        <h2>Examples</h2>
        <UI.Tabs defaultValue="mdx" className="min-w-0 max-w-full">
          <UI.TabsList aria-label="Block example format">
            <UI.TabsTrigger value="mdx">MDX</UI.TabsTrigger>
            <UI.TabsTrigger value="react">React</UI.TabsTrigger>
          </UI.TabsList>
          <UI.TabsContent value="mdx" className="min-w-0 max-w-full overflow-x-auto">
            <CopyableCode code={sourceCode} lang="mdx" />
          </UI.TabsContent>
          <UI.TabsContent value="react" className="min-w-0 max-w-full overflow-x-auto">
            <CopyableCode code={entry.codeUsage} lang="tsx" />
          </UI.TabsContent>
        </UI.Tabs>

        <h2>Implementation</h2>
        <p>
          <code>{entry.symbol}</code> is implemented in{" "}
          <a href={`https://github.com/Terra-Symposium/docs/blob/development/${entry.source}`}>
            <code>{entry.source}</code>
          </a>.
        </p>
        <p>
          See the <a href="/1-developer/1-components/3-blocks/">Blocks API</a> and the{" "}
          <a href="/0-consumer/1-authoring/2-blocks/">authoring reference</a>.
        </p>
      </section>
    </div>
  );
}

/*//////////////////////////////////////////////////
WORKBENCH CONTROLS
//////////////////////////////////////////////////*/

/**
 * Colour families and visual treatments available in component variants.
 */
const COLORS = [
  "primary",
  "secondary",
  "gray",
  "destructive",
  "success",
  "caution",
] as const;
/**
 * Finds finite and boolean API props that change a component's visual treatment.
 *
 * @param comp - Component slug whose generated API metadata is inspected.
 * @param memberName - Public export displayed by the demo.
 * @param excluded - Props already controlled by a component-specific selector.
 *
 * @return Supported appearance controls with defaults inferred from the API.
 */
function appearanceOpts(
  comp: CompSlug,
  memberName: string,
  excluded: readonly string[] = [],
): {
  name: string;
  choices: readonly string[];
  initial: string;
  boolean: boolean;
  numeric: boolean;
}[] {
  return (
    componentTsDocs[comp].members.find((item) => item.name === memberName)
      ?.props ?? []
  )
    .filter(
      (prop) =>
        !excluded.includes(prop.name) &&
        (prop.choices.length > 0 ||
          (APPEARANCE_PROPS.has(prop.name) && prop.type.includes("boolean")) ||
          (APPEARANCE_PROPS.has(prop.name) && NUMBER_REGEX.test(prop.type))),
    )
    .map((prop) => {
      const boolean = prop.type.includes("boolean");
      const numeric =
        !boolean && prop.choices.length === 0 && NUMBER_REGEX.test(prop.type);
      const choices = boolean
        ? ["false", "true"]
        : numeric
          ? numericAppearanceChoices(prop.name)
          : prop.choices;
      const declaredDefault = prop.defaultValue?.replace(/^['"]|['"]$/g, "");
      const preferred = (
        {
          size: "md",
          rounded: "full",
          orientation: "horizontal",
          direction: "ltr",
          layout: "default",
        } as Record<string, string>
      )[prop.name];
      return {
        name: prop.name,
        choices,
        initial:
          declaredDefault && choices.includes(declaredDefault)
            ? declaredDefault
            : preferred && choices.includes(preferred)
              ? preferred
              : choices[0]!,
        boolean,
        numeric,
      };
    });
}

/**
 * Supplies safe representative values for numeric size and layout props.
 *
 * @param name - Numeric prop name.
 *
 * @return Useful small, medium, and large values for the prop.
 */
function numericAppearanceChoices(name: string): readonly string[] {
  if (name === "rows" || name === "maxRows") return ["2", "4", "6"];
  if (name === "columns" || name === "cols") return ["1", "2", "3"];
  if (name === "gap") return ["0", "2", "4", "6"];
  return ["160", "320", "480"];
}

/**
 * Applies selected props to every rendered instance of the authored demo target.
 *
 * @param node - Rendered authored demo tree.
 * @param memberName - Public UI export whose props are controlled.
 * @param props - Selected appearance props.
 *
 * @return A cloned tree with appearance props applied to matching target elements.
 */
function applyAppearanceProps(
  node: React.ReactNode,
  memberName: string,
  props: Record<string, unknown>,
): React.ReactNode {
  if (Array.isArray(node))
    return node.map((child) => applyAppearanceProps(child, memberName, props));
  if (!React.isValidElement(node)) return node;
  const originalChildren = (
    node as React.ReactElement<{ children?: React.ReactNode }>
  ).props.children;
  const children = Array.isArray(originalChildren)
    ? originalChildren.map((child) =>
        applyAppearanceProps(child, memberName, props),
      )
    : React.isValidElement(originalChildren)
      ? applyAppearanceProps(originalChildren, memberName, props)
      : originalChildren;
  const updated =
    node.type ===
    (UI as unknown as Record<string, React.ElementType>)[memberName]
      ? props
      : {};
  const elementToClone = node as React.ReactElement<Record<string, unknown>>;
  // Passing a children array as one argument changes Radix Slot's single-child contract and triggers React's missing-key warning.
  return Array.isArray(children)
    ? React.cloneElement(elementToClone, updated, ...children)
    : React.cloneElement(elementToClone, updated, children);
}

// hygiene-ignore single-use -- Keep the paired colour/type transitions together so both controls use the same matrix and fallback order.
/**
 * Replaces a long variant menu with coordinated colour and type controls.
 *
 * @param choices - Supported values for the component variant.
 * @param val - Currently selected variant.
 * @param onChange - Applies the selected variant.
 * @param label - Accessible name for the generated control group.
 *
 * @return Coordinated controls when choices form a colour matrix, otherwise null.
 */
function appearanceControls({
  choices,
  value: val,
  onChange,
  label,
}: {
  choices: readonly string[];
  value: string;
  onChange: (val: string) => void;
  label: string;
}): React.ReactNode {
  const matrix = choices.flatMap((choice) => {
    const color = COLORS.find((candidate) =>
      choice.startsWith(`${candidate}-`),
    );
    return color
      ? [{ choice, color, type: choice.slice(color.length + 1) }]
      : [];
  });
  const colors = [...new Set(matrix.map((opt) => opt.color))];
  const types = [...new Set(matrix.map((opt) => opt.type))];
  if (matrix.length < 8 || colors.length < 3 || types.length < 2) return null;
  const specials = choices.filter(
    (choice) =>
      !matrix.some((opt) => opt.choice === choice) &&
      !COLORS.includes(choice as (typeof COLORS)[number]),
  );
  const selected = matrix.find((opt) => opt.choice === val);
  const color = selected?.color ?? colors[0]!;
  const type = selected?.type ?? (specials.includes(val) ? val : types[0]!);
  return (
    <div role="group" aria-label={label} className={CONTROL_GRID_CLASS}>
      <DemoSelect
        label="Colour"
        value={color}
        choices={colors}
        onChange={(nextColor) => {
          if (specials.includes(type))
            onChange(
              matrix.find((opt) => opt.color === nextColor)?.choice ?? val,
            );
          else
            onChange(
              matrix.find((opt) => opt.color === nextColor && opt.type === type)
                ?.choice ??
                matrix.find((opt) => opt.color === nextColor)?.choice ??
                val,
            );
        }}
      />
      <DemoSelect
        label="Variant"
        value={type}
        choices={[...types, ...specials]}
        onChange={(nextType) => {
          if (specials.includes(nextType)) onChange(nextType);
          else
            onChange(
              matrix.find((opt) => opt.color === color && opt.type === nextType)
                ?.choice ??
                matrix.find((opt) => opt.color === color)?.choice ??
                val,
            );
        }}
      />
    </div>
  );
}

// hygiene-ignore single-use -- Keep the static target table module-scoped so each component reference does not rebuild its mapping.
/** Preferred API member for selecting appearance controls in each authored example. */
const VARIANT_TGTS: Partial<Record<CompSlug, string>> = {
  accordion: "Accordion",
  "alert-dialog": "AlertDialogAction",
  badge: "Badge",
  bubble: "Bubble",
  carousel: "CarouselPrev",
  combobox: "Combobox",
  "data-table": "DataTable",
  dialog: "DialogContent",
  "dropdown-menu": "DropdownMenuItem",
  "form-select": "FormSelect",
  "password-input": "PasswordInput",
  pagination: "PaginationItem",
  "radio-group": "RadioGroupItem",
  select: "SelectTrigger",
  sheet: "SheetContent",
  sidebar: "Sidebar",
  "toggle-group": "ToggleGroup",
};

/**
 * Renders a labelled selector for a finite workbench state.
 *
 * @param label - Text identifying the controlled state.
 * @param val - Currently selected option.
 * @param choices - Options available in the selector.
 * @param onChange - Receives a newly selected value.
 *
 * @return A labelled component selector.
 */
function DemoSelect({
  label,
  value: val,
  choices,
  onChange,
}: {
  label: string;
  value: string;
  choices: readonly string[];
  onChange: (val: string) => void;
}): React.JSX.Element {
  const id = React.useId();
  const [container, setContainer] = React.useState<HTMLElement | null>(null);
  return (
    <div ref={setContainer} className="grid min-w-0 gap-2">
      <UI.PortalContainerProvider container={container}>
        <UI.Label htmlFor={id}>{label}</UI.Label>
        <UI.Select value={val} onValueChange={onChange}>
          <UI.SelectTrigger id={id} className="w-full">
            <UI.SelectVal />
          </UI.SelectTrigger>
          <UI.SelectContent>
            {choices.map((choice) => (
              <UI.SelectItem key={choice} value={choice}>
                {choice}
              </UI.SelectItem>
            ))}
          </UI.SelectContent>
        </UI.Select>
      </UI.PortalContainerProvider>
    </div>
  );
}

/**
 * Renders a labelled boolean control for an interactive example.
 *
 * @param label - Text identifying the controlled state.
 * @param checked - Current boolean value.
 * @param onChange - Receives a new checked state.
 *
 * @return A labelled checkbox.
 */
function DemoCheckbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}): React.JSX.Element {
  const id = React.useId();
  return (
    <div className="flex min-h-10 items-center gap-2 rounded-md border border-primary-5 bg-primary-1 px-3">
      <UI.Checkbox
        id={id}
        checked={checked}
        onCheckedChange={(val) => onChange(val === true)}
      />
      <UI.Label htmlFor={id}>{label}</UI.Label>
    </div>
  );
}

/**
 * Renders a labelled switch for optional parts of the CodeBlock example.
 *
 * @param label - Accessible label for the switch.
 * @param checked - Whether the switch is on.
 * @param onChange - Called when the switch value changes.
 *
 * @return The labelled switch control.
 */
function DemoSwitch({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}): React.JSX.Element {
  const id = React.useId();
  return (
    <div className="flex min-h-10 items-center gap-3 rounded-md border border-primary-5 bg-primary-1 px-3">
      <UI.Switch
        id={id}
        checked={checked}
        onCheckedChange={onChange}
        aria-label={label}
      />
      <UI.Label htmlFor={id}>{label}</UI.Label>
    </div>
  );
}

/**
 * Renders an example snippet with the shared Docs code renderer.
 *
 * @param code - Source to display and copy.
 * @param lang - Syntax language for the Docs code block.
 * @param className - Additional classes for the code block.
 *
 * @return The formatted, copyable code example.
 */
function CopyableCode({
  code,
  lang = "tsx",
  className,
}: {
  code: string;
  lang?: string;
  className?: string;
}): React.JSX.Element {
  return (
    <UI.CodeBlock className={className}>
      <UI.CodeBlockHeader>
        <UI.CodeBlockTitle>{lang}</UI.CodeBlockTitle>
        <UI.CodeBlockActions>
          <UI.CodeBlockCopyButton value={code} />
        </UI.CodeBlockActions>
      </UI.CodeBlockHeader>
      <UI.CodeBlockContent lineNumbers>{code}</UI.CodeBlockContent>
    </UI.CodeBlock>
  );
}

/**
 * Renders the source metadata, live example, and generated TypeScript API table.
 *
 * @param comp - Component slug whose source, example, and generated API are displayed.
 *
 * @return The full component reference content for the selected component.
 */
export function ComponentReference({
  component: comp,
}: {
  component: CompSlug;
}): React.JSX.Element {
  const docs = componentTsDocs[comp];
  const primaryDocs = docs.members.find(
    (member) => member.name === docs.demoExport,
  );
  const useWhen = primaryDocs?.tags
    .filter((tag) => tag.name === "docsUseWhen")
    .map((tag) => tag.text);
  const avoid = primaryDocs?.tags
    .filter((tag) => tag.name === "docsDont")
    .map((tag) => tag.text);
  const tgtNames = componentTsDocs[comp].members
    .filter((member) =>
      new RegExp(`<${member.name}(?=[\\s/>])`).test(DEMO_REGISTRY[comp].code),
    )
    .map((member) => member.name);
  const preferredTgt = VARIANT_TGTS[comp] ?? docs.demoExport;
  const tgtChoices = tgtNames.includes(preferredTgt)
    ? [preferredTgt, ...tgtNames.filter((name) => name !== preferredTgt)]
    : tgtNames.length > 0
      ? tgtNames
      : [docs.demoExport];
  const isCodeBlock = comp === "code-block";
  const [tgtMember, setTgtMember] = React.useState(
    isCodeBlock ? "CodeBlock" : tgtChoices[0]!,
  );
  const opts = appearanceOpts(comp, tgtMember);
  if (
    comp === "code-block" &&
    tgtMember === "CodeBlock" &&
    !opts.some((opt) => opt.name === "variant")
  ) {
    opts.unshift({
      name: "variant",
      choices: Object.keys(UI.BUTTON_VARIANT_VALUES),
      initial: "primary-tonal",
      boolean: false,
      numeric: false,
    });
  }
  const [vals, setVals] = React.useState<Record<string, string>>(() =>
    Object.fromEntries(opts.map((opt) => [opt.name, opt.initial])),
  );
  const appearanceProps = Object.fromEntries(
    opts.map((opt) => [
      opt.name,
      opt.boolean
        ? vals[opt.name] === "true"
        : opt.numeric
          ? Number(vals[opt.name])
          : vals[opt.name],
    ]),
  );
  const variant = opts.find((opt) => opt.name === "variant");
  const variantChoices = variant?.choices ?? [];
  const [showCopyButtons, setShowCopyButtons] = React.useState(true);
  const [showHeaders, setShowHeaders] = React.useState(true);
  const [showFooters, setShowFooters] = React.useState(true);
  const [showLineNumbers, setShowLineNumbers] = React.useState(true);
  const onTgtMemberChange = (member: string): void => {
    setTgtMember(member);
    setVals(
      Object.fromEntries(
        appearanceOpts(comp, member).map((opt) => [opt.name, opt.initial]),
      ),
    );
  };
  return (
    <div className="flow">
      <section className="flow" aria-labelledby="component-usage-heading">
        <h2 id="component-usage-heading">Usage</h2>
        <p>{docs.description}</p>
        <p>
          Source:{" "}
          <a
            href={`https://github.com/Terra-Symposium/styling/blob/development/${docs.source}`}
          >
            <code>{docs.source}</code>
          </a>{" "}
          {"shadcnUrl" in docs && docs.shadcnUrl && (
            <a href={docs.shadcnUrl} target="_blank" rel="noreferrer">
              shadcn/ui reference
            </a>
          )}
        </p>
        <p>{componentNotes[comp]}</p>
        {useWhen?.length || avoid?.length ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {useWhen?.map((guidance) => (
              <UI.Card key={guidance} size="sm">
                <UI.CardHeader>
                  <UI.CardTitle className="!my-0">Use when</UI.CardTitle>
                </UI.CardHeader>
                <UI.CardContent>{guidance}</UI.CardContent>
              </UI.Card>
            ))}
            {avoid?.map((guidance) => (
              <UI.Card key={guidance} size="sm">
                <UI.CardHeader>
                  <UI.CardTitle className="!my-0">Avoid</UI.CardTitle>
                </UI.CardHeader>
                <UI.CardContent>{guidance}</UI.CardContent>
              </UI.Card>
            ))}
          </div>
        ) : null}
        <h3 id="component-example-heading">Preview</h3>
        <aside className="block my-0 flow-root" data-docs-aside="example">
          <p className="title">Interactive example</p>
          <div className="grid gap-4">
            <div className={CONTROL_GRID_CLASS}>
              {!isCodeBlock && (
                <DemoSelect
                  label="Component part"
                  value={tgtMember}
                  choices={tgtChoices}
                  onChange={onTgtMemberChange}
                />
              )}
              {variant && variantChoices.length > 0
                ? (appearanceControls({
                    choices: variantChoices,
                    value: vals.variant!,
                    onChange: (val) =>
                      setVals((curr) => ({ ...curr, variant: val })),
                    label: "Variant",
                  }) ?? (
                    <DemoSelect
                      label="Variant"
                      value={vals.variant!}
                      choices={variantChoices}
                      onChange={(val) =>
                        setVals((curr) => ({ ...curr, variant: val }))
                      }
                    />
                  ))
                : null}
              {opts
                .filter((opt) => opt.name !== "variant")
                .map((opt) => {
                  const label = opt.name
                    .replace(/[A-Z]/g, (letter) => ` ${letter.toLowerCase()}`)
                    .replace(/^./, (letter) => letter.toUpperCase());
                  return opt.boolean ? (
                    <DemoCheckbox
                      key={opt.name}
                      label={label}
                      checked={vals[opt.name] === "true"}
                      onChange={(checked) =>
                        setVals((curr) => ({
                          ...curr,
                          [opt.name]: String(checked),
                        }))
                      }
                    />
                  ) : (
                    <DemoSelect
                      key={opt.name}
                      label={label}
                      value={vals[opt.name]!}
                      choices={opt.choices}
                      onChange={(val) =>
                        setVals((curr) => ({ ...curr, [opt.name]: val }))
                      }
                    />
                  );
                })}
              {isCodeBlock && (
                <>
                  <DemoSwitch
                    label="Show headers"
                    checked={showHeaders}
                    onChange={setShowHeaders}
                  />
                  <DemoSwitch
                    label="Show copy buttons"
                    checked={showCopyButtons}
                    onChange={setShowCopyButtons}
                  />
                  <DemoSwitch
                    label="Show line numbers"
                    checked={showLineNumbers}
                    onChange={setShowLineNumbers}
                  />
                  <DemoSwitch
                    label="Show footers"
                    checked={showFooters}
                    onChange={setShowFooters}
                  />
                </>
              )}
            </div>
            <UI.Tabs defaultValue="rendered" className="min-w-0 max-w-full">
              <UI.TabsList aria-label="Example view">
                <UI.TabsTrigger value="rendered">Rendered</UI.TabsTrigger>
                <UI.TabsTrigger value="code">Code</UI.TabsTrigger>
              </UI.TabsList>
              <UI.TabsContent value="rendered">
                {applyAppearanceProps(
                  (
                    DEMO_REGISTRY[comp].Preview as (props: {
                      variant?: string;
                      triggerVariant?: string;
                      selection?: "none" | "surface" | "line";
                      showCopyButtons?: boolean;
                      showHeaders?: boolean;
                      showFooters?: boolean;
                      showLineNumbers?: boolean;
                    }) => React.ReactNode
                  )({
                    variant: undefined,
                    triggerVariant: undefined,
                    selection: undefined,
                    showCopyButtons,
                    showHeaders,
                    showFooters,
                    showLineNumbers,
                  }),
                  tgtMember,
                  appearanceProps,
                )}
              </UI.TabsContent>
              <UI.TabsContent
                value="code"
                className="min-w-0 max-w-full overflow-x-auto"
              >
                <CopyableCode
                  code={DEMO_REGISTRY[comp].code.replace(
                    new RegExp(
                      `<${tgtMember}(?=[\\s/>])([^>]*?)(\\s*/?)>`,
                      "g",
                    ),
                    (_match, attrs: string, close: string) => {
                      let nextAttrs = attrs;
                      for (const [name, val] of Object.entries(
                        appearanceProps,
                      )) {
                        nextAttrs = nextAttrs.replace(
                          new RegExp(
                            `\\s+${name}=(?:'[^']*'|"[^"]*"|\\{[^}]*\\})`,
                            "g",
                          ),
                          "",
                        );
                        nextAttrs += ` ${name}=${typeof val === "boolean" || typeof val === "number" ? `{${val}}` : `'${String(val).replaceAll("'", "\\'")}'`}`;
                      }
                      return `<${tgtMember}${nextAttrs}${close}>`;
                    },
                  )}
                />
              </UI.TabsContent>
            </UI.Tabs>
          </div>
        </aside>
        <h3 id="component-api-heading">TypeScript API</h3>
        <UI.DataTable
          rows={docs.members}
          rowKey="name"
          tableWidth="medium"
          columns={[
            { key: "member", label: "API member and props" },
            { key: "signature", label: "TypeScript signature" },
          ]}
          renderRow={(member) => {
            const props = member.props.filter(
              (prop) =>
                !prop.name.startsWith("on") &&
                !NON_DISPLAY_PROPS.has(prop.name),
            );
            return (
              <UI.TableRow>
                <UI.TableCell className="!p-2 align-top">
                  <div className="grid gap-1">
                    <strong>{member.name}</strong>
                    {member.summary ? <span>{member.summary}</span> : null}
                    {member.tags.filter(
                      (tag) =>
                        !["docsId", "docsUseWhen", "docsDont"].includes(
                          tag.name,
                        ),
                    ).length > 0 ? (
                      <span className="text-sm text-primary-11">
                        {member.tags
                          .filter(
                            (tag) =>
                              !["docsId", "docsUseWhen", "docsDont"].includes(
                                tag.name,
                              ),
                          )
                          .map((tag) => `@${tag.name} ${tag.text}`)
                          .join(" · ")}
                      </span>
                    ) : null}
                    {tgtChoices.includes(member.name) ? (
                      <UI.Button
                        variant="underline"
                        size="sm"

                        className="w-fit"
                        onClick={() => {
                          onTgtMemberChange(member.name);
                          document
                            .getElementById("component-example-heading")
                            ?.scrollIntoView({
                              behavior: "smooth",
                              block: "start",
                            });
                        }}
                      >
                        Preview this export
                      </UI.Button>
                    ) : null}
                    {props.length > 0 ? (
                      <details className="mt-2">
                        <summary className="cursor-pointer font-medium">
                          Props ({props.length})
                        </summary>
                        <div className="mt-2">
                          <UI.Table className="min-w-[600px] text-xs">
                            <UI.TableHeader>
                              <UI.TableRow>
                                <UI.TableHead className="!h-auto !px-1 !py-1">
                                  Prop
                                </UI.TableHead>
                                <UI.TableHead className="!h-auto !px-1 !py-1">
                                  Type
                                </UI.TableHead>
                                <UI.TableHead className="!h-auto !px-1 !py-1">
                                  Default
                                </UI.TableHead>
                                <UI.TableHead className="!h-auto !px-1 !py-1">
                                  Description
                                </UI.TableHead>
                              </UI.TableRow>
                            </UI.TableHeader>
                            <UI.TableBody>
                              {props.map((prop) => (
                                <UI.TableRow key={prop.name}>
                                  <UI.TableCell className="!p-1 align-top">
                                    <code>{prop.name}</code>
                                    {prop.optional ? "?" : ""}
                                  </UI.TableCell>
                                  <UI.TableCell className="!p-1 align-top">
                                    <code className="break-all">
                                      {prop.type}
                                    </code>
                                    {prop.choices.length > 0 && (
                                      <small className="block">
                                        Choices: {prop.choices.join(", ")}
                                      </small>
                                    )}
                                  </UI.TableCell>
                                  <UI.TableCell className="!p-1 align-top">
                                    <code>
                                      {"defaultValue" in prop
                                        ? String(prop.defaultValue)
                                        : "Not declared"}
                                    </code>
                                  </UI.TableCell>
                                  <UI.TableCell className="!p-1 align-top">
                                    {prop.description || "None"}
                                  </UI.TableCell>
                                </UI.TableRow>
                              ))}
                            </UI.TableBody>
                          </UI.Table>
                        </div>
                      </details>
                    ) : null}
                  </div>
                </UI.TableCell>
                <UI.TableCell className="!p-0 align-top">
                  <div className="min-w-0 w-full overflow-x-auto">
                    <CopyableCode
                      code={member.signature}
                      lang="typescript"
                      className="m-0 w-full max-w-none rounded-none border-0"
                    />
                  </div>
                </UI.TableCell>
              </UI.TableRow>
            );
          }}
        />
      </section>
    </div>
  );
}
