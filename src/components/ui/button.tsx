
import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

/**
 * ArtsanSkills Brand-Compliant Button
 * Strict color enforcement: Primary action MUST use #B1FF09
 * 
 * @example
 * <Button variant="primary" size="lg" onClick={handleEnroll}>
 *   Enroll Now
 * </Button>
 */
const buttonVariants = cva(
  [
    'inline-flex items-center justify-center',
    'font-as-header font-bold',
    'relative', // For inner outline positioning
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30',
    'disabled:pointer-events-none disabled:opacity-50',
    'gap-2',
    '[&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0'
  ],
  {
    variants: {
      variant: {
        default: [
          'bg-primary text-primary-foreground',
          'hover:bg-secondary',
          'hover:shadow-as-subtle',
          'border-as-outer border-foreground',
        ],
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: [
          'bg-transparent text-primary',
          'border-2 border-primary',
          'hover:bg-primary hover:text-primary-foreground',
        ],
        secondary: [
          'bg-secondary text-secondary-foreground',
          'hover:brightness-110',
        ],
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: ['px-4 py-2', 'text-base', 'rounded-as-button', 'h-10'],
        sm: ['px-3 py-1.5', 'text-sm', 'rounded-as-card', 'h-9'],
        lg: ['px-6 py-3', 'text-lg', 'rounded-as-button', 'h-11'],
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  withInnerOutline?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, withInnerOutline = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      >
        {withInnerOutline && (
          <span className="absolute inset-0 rounded-inherit border-as-inner pointer-events-none" />
        )}
        {props.children}
      </Comp>
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
