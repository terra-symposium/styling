import type * as React from 'react';
import type { VariantProps } from 'class-variance-authority';
import type { ACTION_VARIANTS } from './variants.js';

export type UiSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type Size = UiSize;
export type CompactSize = Exclude<Size, 'xl'>;
export type UiColor = 'primary' | 'secondary' | 'gray' | 'destructive';
export type UiType = 'default' | 'outline' | 'ghost' | 'tonal' | 'saturated' | 'link' | 'underline';
export type SurfaceMatrixVariant = UiColor | `${UiColor}-${Exclude<UiType, 'default' | 'link' | 'underline'>}`;
export type FormControlVariant = UiColor | `${UiColor}-${Extract<UiType, 'outline' | 'ghost' | 'tonal'>}`;
export type Variant = 'default' | 'sm' | 'xs';
export type UiButtonButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof ACTION_VARIANTS> & { asChild?: boolean; loading?: boolean };
export type ButtonVariantProps = UiButtonButtonProps['variant'];

export type AnchorCardProps = {
	variant?: SurfaceMatrixVariant | 'error' | 'correct' | 'info' | 'success' | 'warning' | 'transparent' | 'dark';
	size?: Size;
	inverse?: boolean;
	interactive?: boolean;
	printed?: boolean;
	disabled?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type CardProps =
	| ({
			variant?: SurfaceMatrixVariant | 'error' | 'correct' | 'info' | 'success' | 'warning' | 'transparent' | 'dark';
			size?: Size;
			inverse?: boolean;
			interactive?: boolean;
			printed?: boolean;
			disabled?: boolean;
	  } & React.HTMLAttributes<HTMLDivElement> & { href?: never })
	| AnchorCardProps;
export type CarouselApi = import('embla-carousel-react').UseEmblaCarouselType[1];
type UseCarouselParams = Parameters<typeof import('embla-carousel-react').default>;
export type CarouselProps = { opts?: UseCarouselParams[0]; plugins?: UseCarouselParams[1]; orientation?: 'horizontal' | 'vertical'; setApi?: (api: CarouselApi) => void };
export type CarouselCtxProps = {
	carouselRef: ReturnType<typeof import('embla-carousel-react').default>[0];
	api: ReturnType<typeof import('embla-carousel-react').default>[1];
	scrollPrev: () => void;
	scrollNext: () => void;
	canScrollPrev: boolean;
	canScrollNext: boolean;
} & CarouselProps;
export type UiComboboxOption = { value: string; label: React.ReactNode; [key: string]: string | number | React.ReactNode };
export type CommandDialogProps = import('@radix-ui/react-dialog').DialogProps & { size?: Size; className?: string };
export type CommandInputProps = React.ComponentPropsWithoutRef<typeof import('cmdk').Command.Input> & {
	value?: string;
	onValueChange?: ((value: string) => void) | undefined;
	onClear?: (() => void) | undefined;
};
export type FormFieldCtxVal<
	TFieldValues extends import('react-hook-form').FieldValues = import('react-hook-form').FieldValues,
	TName extends import('react-hook-form').FieldPath<TFieldValues> = import('react-hook-form').FieldPath<TFieldValues>,
> = { name: TName };
export type IdArgs = { id: string };
export type InputProps = Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> & { icon?: React.ReactNode; variant?: FormControlVariant | 'ghost'; size?: UiSize };
export type SelectSize = 'default' | Size;
export type SidebarCtxProps = {
	state: 'expanded' | 'collapsed';
	open: boolean;
	setOpen: (open: boolean) => void;
	openMobile: boolean;
	setOpenMobile: (open: boolean) => void;
	isMobile: boolean;
	toggleSidebar: () => void;
};
