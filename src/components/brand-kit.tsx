/**
 * src/components/brand-kit.tsx
 * Shared brand identity components for the Website Media Kit and Terra Docs.
 */

/*//////////////////////////////////////////////////
IMPORTS
//////////////////////////////////////////////////*/

// API
import { cn } from "../lib/cn.js";

// COMPONENTS
import * as React from "react";
import {
  ArrowUpRight as OpenIcon,
  Download as DownloadIcon,
  Jpg,
  Png,
  Svg,
} from "@carbon/icons-react";
import { ButtonLink } from "./ui/button.js";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card.js";
import { DataTable } from "./data-table.js";
import { Label } from "./ui/label.js";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectVal,
} from "./ui/select.js";

// TYPES
import type { DataTableColumn } from "./data-table.js";
import type { Size } from "./ui/types.js";

/*//////////////////////////////////////////////////
TYPES
//////////////////////////////////////////////////*/

/**
 * Describes an action shown beside a shared brand asset.
 */
export type MediaKitAction = {
  ariaLabel?: string;
  download?: string;
  href: string;
  icon?: "download" | "open";
  label?: string;
  rel?: string;
  target?: string;
  variant?: "ghost" | "underline";
};

/**
 * Describes a logo variant and the files available for download.
 */
export type MediaKitLogo = {
  alt: string;
  className?: string;
  downloads: readonly { filename: string; format: string; href: string }[];
  kind?: BrandLogoKind;
  imageClassName?: string;
  label: string;
  layoutClassName?: string;
  mediaClassName?: string;
  preview: string;
};

/**
 * Identifies a family of brand logo assets.
 */
export type BrandLogoKind = "wordmarks" | "favicons" | "socials";

/*//////////////////////////////////////////////////
DATA
//////////////////////////////////////////////////*/

const LOGO_GROUPS: readonly {
  kind: BrandLogoKind;
  label: string;
  variants: readonly { label: string; slug: string; alt: string }[];
}[] = [
  {
    kind: "wordmarks",
    label: "Wordmarks",
    variants: [
      {
        label: "Regular",
        slug: "wordmark-regular",
        alt: "Terra Symposium regular wordmark",
      },
      {
        label: "Italic",
        slug: "wordmark-italic",
        alt: "Terra Symposium italic wordmark",
      },
    ],
  },
  {
    kind: "favicons",
    label: "Favicons",
    variants: [
      {
        label: "Regular",
        slug: "favicon-regular",
        alt: "Terra Symposium regular favicon",
      },
      {
        label: "Italic",
        slug: "favicon-italic",
        alt: "Terra Symposium italic favicon",
      },
    ],
  },
  {
    kind: "socials",
    label: "Social tiles",
    variants: [
      {
        label: "Blue",
        slug: "social-blue",
        alt: "Terra Symposium blue social tile",
      },
      {
        label: "Burgundy",
        slug: "social-burgundy",
        alt: "Terra Symposium burgundy social tile",
      },
      {
        label: "Green",
        slug: "social-green",
        alt: "Terra Symposium green social tile",
      },
      {
        label: "Purple",
        slug: "social-purple",
        alt: "Terra Symposium purple social tile",
      },
    ],
  },
];

const LOGO_SIZES = ["sm", "md", "lg"] as const;

const LOGO_FMTS = [
  { ext: "jpg", label: "JPG", Icon: Jpg },
  { ext: "png", label: "PNG", Icon: Png },
  { ext: "svg", label: "SVG", Icon: Svg },
] as const;

/*//////////////////////////////////////////////////
COMPONENTS
//////////////////////////////////////////////////*/

/**
 * Media asset card shared by Website and documentation brand galleries.
 *
 * @param actions - Actions available for the asset.
 * @param actionsLabel - Accessible label for the action group.
 * @param className - Additional classes for the card.
 * @param footerClass - Additional classes for the card footer.
 * @param media - Image or linked media shown in the card.
 * @param size - Card size variant.
 * @param title - Visible card title.
 *
 * @return A shared media card with its available actions.
 */
export function MediaKitAssetCard({
  actions,
  actionsLabel,
  className,
  footerClass,
  media,
  size = "xs",
  title,
}: {
  actions: readonly MediaKitAction[];
  actionsLabel?: string;
  className?: string;
  footerClass?: string;
  media: {
    alt: string;
    ariaLabel?: string;
    className: string;
    href?: string;
    imageClassName?: string;
    rel?: string;
    src: string;
    style?: React.CSSProperties;
    target?: string;
  };
  size?: Size;
  title: string;
}): React.JSX.Element {
  const img = (
    <img
      src={media.src}
      alt={media.alt}
      className={media.imageClassName}
      loading="lazy"
    />
  );
  return (
    <Card
      size={size}
      className={cn("group flex flex-col overflow-hidden", className)}
    >
      {media.href ? (
        <a
          href={media.href}
          target={media.target}
          rel={media.rel}
          aria-label={media.ariaLabel}
          className={media.className}
          style={media.style}
        >
          {img}
        </a>
      ) : (
        <div className={media.className} style={media.style}>
          {img}
        </div>
      )}
      <CardFooter
        aria-label={actionsLabel || `${title} actions`}
        className={cn(
          "min-h-9 justify-between gap-2 text-primary-11 text-sm",
          footerClass,
        )}
      >
        <p className="font-semibold">{title}</p>
        <div className="flex items-center gap-2">
          {actions.map((action, i) => (
            <ButtonLink
              key={action.href || i}
              href={action.href}
              download={action.download}
              target={action.target}
              rel={
                action.rel ??
                (action.target === "_blank" ? "noopener noreferrer" : undefined)
              }
              aria-label={action.ariaLabel || action.label}
              variant={action.variant ?? "ghost"}
              size={action.variant === "underline" ? "xs" : "icon"}
            >
              {action.label}
              {action.icon === "download" && (
                <DownloadIcon aria-hidden="true" />
              )}
              {action.icon === "open" && <OpenIcon aria-hidden="true" />}
            </ButtonLink>
          ))}
        </div>
      </CardFooter>
    </Card>
  );
}

/**
 * Renders the complete shared logo inventory, optionally filtered by logo family.
 *
 * @param logos - Optional logo records to render instead of the built-in inventory.
 * @param kind - Optional family to display.
 * @param assetBase - Base path used to resolve logo files.
 *
 * @return The selected logo gallery.
 */
export function BrandLogoGallery({
  logos,
  kind,
  assetBase = "/_docs/assets/marketing/_images/logos/",
}: {
  logos?: readonly MediaKitLogo[];
  kind?: BrandLogoKind;
  assetBase?: string;
}): React.JSX.Element {
  const base = assetBase.endsWith("/") ? assetBase : `${assetBase}/`;
  const [selections, setSelections] = React.useState<
    Record<
      BrandLogoKind,
      { variant: string; size: (typeof LOGO_SIZES)[number] }
    >
  >({
    wordmarks: { variant: LOGO_GROUPS[0].variants[0].slug, size: "md" },
    favicons: { variant: LOGO_GROUPS[1].variants[0].slug, size: "md" },
    socials: { variant: LOGO_GROUPS[2].variants[0].slug, size: "md" },
  });
  if (logos) {
    return (
      <div
        className="grid w-full min-w-0 gap-4"
        style={{
          gridTemplateColumns:
            "repeat(auto-fit, minmax(min(16rem, 100%), 1fr))",
        }}
      >
        {logos
          .filter((l) => !kind || l.kind === kind)
          .map((l) => (
            <MediaKitAssetCard
              key={l.label}
              title={l.label}
              actionsLabel={`Download ${l.label} logo`}
              className={cn("min-w-0 overflow-hidden", l.className)}
              media={{
                alt: l.alt,
                className: cn(
                  "flex min-w-0 items-center justify-center overflow-hidden rounded-lg bg-primary-1 p-4",
                  l.mediaClassName,
                ),
                style: { aspectRatio: "1" },
                imageClassName: l.imageClassName ?? "block h-auto w-full",
                src: l.preview,
              }}
              actions={l.downloads.map((file) => ({
                ariaLabel: `Download ${l.label} as ${file.format}`,
                download: file.filename,
                href: file.href,
                icon: "download" as const,
              }))}
            />
          ))}
      </div>
    );
  }

  // Keep the legacy data prop usable while new consumers share the selectable inventory.
  return (
    <div
      data-brand-logo-gallery
      data-asset-base={base}
      className="grid w-full min-w-0 gap-5"
      style={{
        gridTemplateColumns: "repeat(auto-fit, minmax(min(16rem, 100%), 1fr))",
      }}
    >
      {(kind ? LOGO_GROUPS.filter((g) => g.kind === kind) : LOGO_GROUPS).map(
        (g) => {
          const { variant: variantSlug, size } = selections[g.kind];
          const filename = (ext: string) => `${variantSlug}-${size}.${ext}`;
          const variantLabel = `${g.kind}-variant-label`;
          const sizeLabel = `${g.kind}-size-label`;
          return (
            <Card
              key={g.kind}
              data-brand-logo-group={g.kind}
              role="group"
              aria-label={g.label}
              variant="primary-tonal"
              size="sm"
              className="min-w-0 overflow-hidden"
            >
              <CardHeader>
                <CardTitle>{g.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid min-w-0 grid-cols-2 gap-3">
                  <div className="grid min-w-0 gap-1">
                    <Label id={variantLabel}>Variant</Label>
                    <Select
                      value={variantSlug}
                      onValueChange={(val) =>
                        setSelections((curr) => ({
                          ...curr,
                          [g.kind]: { ...curr[g.kind], variant: val },
                        }))
                      }
                    >
                      <SelectTrigger
                        aria-labelledby={variantLabel}
                        data-brand-logo-variant
                      >
                        <SelectVal />
                      </SelectTrigger>
                      <SelectContent>
                        {g.variants.map((v) => (
                          <SelectItem key={v.slug} value={v.slug}>
                            {v.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid min-w-0 gap-1">
                    <Label id={sizeLabel}>Size</Label>
                    <Select
                      value={size}
                      onValueChange={(val) =>
                        setSelections((curr) => ({
                          ...curr,
                          [g.kind]: {
                            ...curr[g.kind],
                            size: val as (typeof LOGO_SIZES)[number],
                          },
                        }))
                      }
                    >
                      <SelectTrigger
                        aria-labelledby={sizeLabel}
                        data-brand-logo-size
                      >
                        <SelectVal />
                      </SelectTrigger>
                      <SelectContent>
                        {LOGO_SIZES.map((s) => (
                          <SelectItem key={s} value={s}>
                            {s.toUpperCase()}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div
                  className="mt-4 flex w-full min-w-0 items-center justify-center rounded-lg border border-primary-6 bg-primary-1 p-4"
                  style={{ aspectRatio: "1" }}
                >
                  <img
                    src={`${base}${filename("png")}`}
                    alt={
                      (
                        g.variants.find((item) => item.slug === variantSlug) ??
                        g.variants[0]
                      ).alt
                    }
                    className="max-h-full max-w-full not-prose"
                  />
                </div>
              </CardContent>
              <CardFooter
                aria-label={`${g.label} downloads`}
                className="justify-start gap-2"
              >
                {LOGO_FMTS.map((fmt) => (
                  <ButtonLink
                    key={fmt.ext}
                    aria-label={`Download ${g.label} as ${fmt.label}`}
                    title={fmt.label}
                    href={`${base}${filename(fmt.ext)}`}
                    download={filename(fmt.ext)}
                    variant="ghost"
                    size="icon"
                  >
                    <fmt.Icon aria-hidden="true" className="size-6" />
                  </ButtonLink>
                ))}
              </CardFooter>
            </Card>
          );
        },
      )}
    </div>
  );
}

/**
 * Shared typography reference used by the Website Media Kit and Terra Docs.
 *
 * @return The shared typography specimens and guidance.
 */
export function BrandTypography(): React.JSX.Element {
  /**
   * Describes one typography use case in the brand reference.
   */
  type TypographyRow = {
    situation: string;
    font: string;
    fontSize: string;
    fontWeight: number;
    fontStyle: "normal" | "italic";
    example: string;
  };
  // hygiene-ignore single-use -- Keep the specimens named as one authored dataset for the table. TSDoc: Describes one typography use case in the brand reference.
  const rows: readonly TypographyRow[] = [
    {
      situation: "Title",
      font: "Avara",
      fontSize: "3rem",
      fontWeight: 500,
      fontStyle: "italic",
      example: "Quirky",
    },
    {
      situation: "Stylistic Title",
      font: "Avara",
      fontSize: "2.25rem",
      fontWeight: 500,
      fontStyle: "normal",
      example: "Classic",
    },
    {
      situation: "Header",
      font: "Authentic Sans 150",
      fontSize: "1.875rem",
      fontWeight: 800,
      fontStyle: "normal",
      example: "Legible and modern.",
    },
    {
      situation: "Section Heading",
      font: "Authentic Sans 150",
      fontSize: "1.5rem",
      fontWeight: 800,
      fontStyle: "normal",
      example: "Legible and modern.",
    },
    {
      situation: "Body",
      font: "Authentic Sans 90",
      fontSize: "1rem",
      fontWeight: 400,
      fontStyle: "normal",
      example: "Legible and modern.",
    },
    {
      situation: "Tags",
      font: "Avara",
      fontSize: "0.875rem",
      fontWeight: 500,
      fontStyle: "normal",
      example: "Classic.",
    },
  ];
  const style = (row: TypographyRow) => ({
    fontFamily: row.font.startsWith("Avara")
      ? "Avara, serif"
      : "Authentic Sans, sans-serif",
    fontSize: row.fontSize,
    fontStyle: row.fontStyle,
    fontWeight: row.fontWeight,
    lineHeight: 1.15,
  });
  // hygiene-ignore single-use -- Keep the column definitions grouped as the table schema. TSDoc: Describes one typography use case in the brand reference.
  const cols: readonly DataTableColumn<TypographyRow>[] = [
    { key: "situation", label: "💭 Situation" },
    {
      key: "font",
      label: "🔤 Font",
      render: (row) => <span style={style(row)}>{row.font}</span>,
    },
    {
      key: "example",
      label: "🧪 Example",
      render: (row) => <span style={style(row)}>{row.example}</span>,
    },
  ];
  return <DataTable rows={rows} columns={cols} rowKey="situation" />;
}

export { HueDemo as BrandColors } from "../lib/hue-demo.js";
